import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ArtistProfile, Inquiry, Language, SearchFilters } from '../types';
import { INITIAL_ARTISTS, EMPTY_ARTIST_PROFILE } from '../mockData';
import { translations } from '../translations';
import { 
  auth, 
  db, 
  googleProvider,
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection, 
  query, 
  where, 
  getDocs, 
  addDoc,
  serverTimestamp,
  orderBy
} from '../firebase';
import { onSnapshot } from 'firebase/firestore';

interface AppContextType {
  language: Language;
  dir: 'ltr' | 'rtl';
  t: typeof translations['en'];
  setLanguage: (lang: Language) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  artists: ArtistProfile[];
  setArtists: React.Dispatch<React.SetStateAction<ArtistProfile[]>>;
  inquiries: Inquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<Inquiry[]>>;
  currentView: string; // 'home' | 'search' | 'profile-view' | 'profile-edit' | 'login' | 'register' | 'inquiries'
  selectedArtistId: string | null;
  setView: (view: string, artistId?: string | null) => void;
  isLoading: boolean;
  
  // Real backend actions
  loginUser: (email: string, role: 'artist' | 'venue') => Promise<boolean>;
  registerUser: (name: string, email: string, role: 'artist' | 'venue') => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logoutUser: () => Promise<void>;
  saveArtistProfile: (profile: ArtistProfile) => Promise<void>;
  submitInquiry: (inquiry: Omit<Inquiry, 'id' | 'createdAt'>) => Promise<void>;
  
  // Google sign in role selection support
  pendingGoogleUser: any | null;
  setPendingGoogleUser: (user: any | null) => void;
  completeGoogleSignUp: (role: 'artist' | 'venue', businessName?: string, city?: string, phone?: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('giglink_lang');
    return (stored as Language) || 'he'; // Default to Hebrew as requested for RTL support first!
  });
  
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [artists, setArtists] = useState<ArtistProfile[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Google sign in role selection support
  const [pendingGoogleUser, setPendingGoogleUser] = useState<any | null>(null);

  // Routing
  const [currentView, setCurrentViewState] = useState<string>('home');
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const setView = (view: string, artistId: string | null = null) => {
    setCurrentViewState(view);
    setSelectedArtistId(artistId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    localStorage.setItem('giglink_lang', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const dir = language === 'he' ? 'rtl' : 'ltr';
  const t = translations[language];

  // Helper mapping functions
  const mapDocToArtist = (id: string, data: any): ArtistProfile => {
    return {
      id: id,
      userId: data.ownerId || '',
      bandName: data.bandName || '',
      shortDescription: data.slogan || data.description || '',
      genres: data.genres || [],
      regions: data.regions || [],
      minPrice: Number(data.minPrice) || 1500,
      maxPrice: Number(data.maxPrice) || 5000,
      numMusicians: Number(data.musiciansCount) || 1,
      coverImage: data.coverImageUrl || 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200',
      logo: data.logoUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200',
      youtubeVideos: data.youtubeLinks || [],
      audioLinks: data.audioLinks || [],
      socialLinks: {
        facebook: data.socialLinks?.facebook || '',
        instagram: data.socialLinks?.instagram || '',
        spotify: data.socialLinks?.spotify || '',
        youtube: data.socialLinks?.youtube || '',
        website: data.socialLinks?.website || '',
      },
      technicalRider: typeof data.technicalRider === 'string' 
        ? data.technicalRider 
        : `Microphones: ${data.technicalRider?.microphones || 0}\nMonitors: ${data.technicalRider?.monitors || 0}\nMixer Inputs: ${data.technicalRider?.mixerInputs || 0}\nNotes: ${data.technicalRider?.notes || ''}`,
      contactDetails: {
        name: data.contact?.contactName || '',
        email: data.contact?.email || '',
        phone: data.contact?.phone || '',
      },
      isPublished: data.status === 'published',
      eventTypes: data.eventTypes || [],
      foundedYear: data.foundedYear || null,
      status: data.status || 'published',
      technicalRiderStructured: data.technicalRiderStructured || {
        microphones: Number(data.technicalRider?.microphones) || 0,
        monitors: Number(data.technicalRider?.monitors) || 0,
        mixerInputs: Number(data.technicalRider?.mixerInputs) || 0,
        notes: data.technicalRider?.notes || ''
      }
    };
  };

  const mapArtistToDoc = (profile: ArtistProfile): any => {
    return {
      ownerId: profile.userId,
      bandName: profile.bandName,
      slogan: profile.shortDescription,
      description: profile.shortDescription,
      genres: profile.genres,
      regions: profile.regions,
      eventTypes: profile.eventTypes || ['Wedding', 'Club Gig', 'Corporate Event', 'Private Party'],
      minPrice: Number(profile.minPrice),
      maxPrice: Number(profile.maxPrice),
      musiciansCount: Number(profile.numMusicians),
      foundedYear: profile.foundedYear || 2026,
      status: profile.isPublished ? 'published' : 'draft',
      logoUrl: profile.logo,
      coverImageUrl: profile.coverImage,
      youtubeLinks: profile.youtubeVideos,
      audioLinks: profile.audioLinks,
      socialLinks: {
        website: profile.socialLinks?.website || '',
        facebook: profile.socialLinks?.facebook || '',
        instagram: profile.socialLinks?.instagram || '',
        youtube: profile.socialLinks?.youtube || '',
        spotify: profile.socialLinks?.spotify || ''
      },
      technicalRider: {
        microphones: profile.technicalRiderStructured?.microphones || 2,
        monitors: profile.technicalRiderStructured?.monitors || 2,
        mixerInputs: profile.technicalRiderStructured?.mixerInputs || 4,
        notes: profile.technicalRider || ''
      },
      technicalRiderStructured: profile.technicalRiderStructured || {
        microphones: 2,
        monitors: 2,
        mixerInputs: 4,
        notes: profile.technicalRider || ''
      },
      contact: {
        contactName: profile.contactDetails?.name || '',
        phone: profile.contactDetails?.phone || '',
        email: profile.contactDetails?.email || ''
      },
      updatedAt: serverTimestamp()
    };
  };

  // 1. Listen to Artists in Real-time and Seed if empty
  useEffect(() => {
    const q = query(collection(db, 'artists'));
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      if (snapshot.empty) {
        // Seed database on first empty boot
        console.log("Artists collection is empty, seeding with default templates...");
        for (const artist of INITIAL_ARTISTS) {
          const docData = {
            ownerId: artist.userId,
            bandName: artist.bandName,
            slogan: artist.shortDescription,
            description: artist.shortDescription,
            genres: artist.genres,
            regions: artist.regions,
            eventTypes: ['Wedding', 'Club Gig', 'Corporate Event', 'Private Party'],
            minPrice: artist.minPrice,
            maxPrice: artist.maxPrice,
            musiciansCount: artist.numMusicians,
            foundedYear: 2024,
            status: 'published',
            logoUrl: artist.logo,
            coverImageUrl: artist.coverImage,
            youtubeLinks: artist.youtubeVideos,
            audioLinks: artist.audioLinks,
            socialLinks: {
              website: artist.socialLinks.website || '',
              facebook: artist.socialLinks.facebook || '',
              instagram: artist.socialLinks.instagram || '',
              youtube: artist.socialLinks.youtube || '',
              spotify: artist.socialLinks.spotify || ''
            },
            technicalRider: {
              microphones: 4,
              monitors: 4,
              mixerInputs: 12,
              notes: artist.technicalRider
            },
            contact: {
              contactName: artist.contactDetails.name,
              phone: artist.contactDetails.phone,
              email: artist.contactDetails.email
            },
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };
          await setDoc(doc(db, 'artists', artist.id), docData);
        }
      } else {
        const loaded: ArtistProfile[] = [];
        snapshot.forEach((doc) => {
          loaded.push(mapDocToArtist(doc.id, doc.data()));
        });
        setArtists(loaded);
      }
    });

    return () => unsubscribe();
  }, []);

  // 2. Listen to Auth Changes
  useEffect(() => {
    setIsLoading(true);
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Fetch user metadata role
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          
          // Find artist profile ID if role is artist
          let artistProfileId: string | undefined = undefined;
          if (userData.role === 'artist') {
            const artQuery = query(collection(db, 'artists'), where('ownerId', '==', firebaseUser.uid));
            const artSnapshot = await getDocs(artQuery);
            if (!artSnapshot.empty) {
              artistProfileId = artSnapshot.docs[0].id;
            }
          }

          setCurrentUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName || userData.fullName || firebaseUser.email?.split('@')[0] || 'User',
            email: firebaseUser.email || '',
            role: userData.role,
            artistProfileId
          });
          setPendingGoogleUser(null);
        } else {
          // If signed in via Google but doesn't exist in our DB, hold in pending
          setPendingGoogleUser(firebaseUser);
          setCurrentUser(null);
          setView('register');
        }
      } else {
        setCurrentUser(null);
        setPendingGoogleUser(null);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 3. Listen to inquiries in real-time based on active user
  useEffect(() => {
    if (!currentUser) {
      setInquiries([]);
      return;
    }

    let q;
    if (currentUser.role === 'artist') {
      q = query(
        collection(db, 'inquiries'), 
        where('artistOwnerId', '==', currentUser.id)
      );
    } else {
      q = query(
        collection(db, 'inquiries'), 
        where('venueUserId', '==', currentUser.id)
      );
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedInquiries: Inquiry[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        loadedInquiries.push({
          id: doc.id,
          artistId: data.artistId || '',
          artistName: data.artistName || '',
          venueName: data.venueName || '',
          eventDate: data.eventDate || '',
          eventType: data.eventType || '',
          budget: Number(data.budget) || 0,
          message: data.message || '',
          contactEmail: data.contactEmail || '',
          contactPhone: data.contactPhone || '',
          createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt || new Date().toISOString(),
          venueId: data.venueId || '',
          venueUserId: data.venueUserId || '',
          artistOwnerId: data.artistOwnerId || '',
          status: data.status || 'pending'
        });
      });
      // Sort client-side so latest is first
      loadedInquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setInquiries(loadedInquiries);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Authenticate methods using Firebase Client SDK
  const loginUser = async (email: string, role: 'artist' | 'venue'): Promise<boolean> => {
    try {
      setIsLoading(true);
      const emailTrimmed = email.toLowerCase().trim();
      const mockPassword = "password123"; // default mock password to ensure backwards compatibility

      // Attempt to sign in
      const credentials = await signInWithEmailAndPassword(auth, emailTrimmed, mockPassword);
      
      // Verify user document role matches expected role
      const userDoc = await getDoc(doc(db, 'users', credentials.user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.role !== role) {
          // If roles don't match, warn or update
          console.warn(`User role in db is ${userData.role}, but logging in as ${role}. Aligning role...`);
          await updateDoc(doc(db, 'users', credentials.user.uid), { role });
        }
      } else {
        // Create user doc if missing
        await setDoc(doc(db, 'users', credentials.user.uid), {
          uid: credentials.user.uid,
          email: emailTrimmed,
          role: role,
          fullName: emailTrimmed.split('@')[0],
          createdAt: serverTimestamp()
        });
      }

      setView(role === 'artist' ? 'profile-edit' : 'search');
      return true;
    } catch (err: any) {
      console.error("Firebase Login Error", err);
      // Attempt registration with same credentials if user does not exist to retain seamless prototype behaviour!
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        try {
          console.log("Credentials not found, auto-registering user for seamless prototype experience...");
          await registerUser(email.split('@')[0], email, role);
          return true;
        } catch (regErr: any) {
          console.error("Auto registration failed", regErr);
          throw regErr; // Rethrow to let the UI display specific error (like email-already-in-use)
        }
      }
      throw err; // Rethrow other errors as well (like network-request-failed)
    } finally {
      setIsLoading(false);
    }
  };

  const registerUser = async (name: string, email: string, role: 'artist' | 'venue'): Promise<void> => {
    try {
      setIsLoading(true);
      const emailTrimmed = email.toLowerCase().trim();
      const mockPassword = "password123";

      const credentials = await createUserWithEmailAndPassword(auth, emailTrimmed, mockPassword);
      const uid = credentials.user.uid;

      // 1. Create User Document
      await setDoc(doc(db, 'users', uid), {
        uid: uid,
        email: emailTrimmed,
        role: role,
        fullName: name,
        createdAt: serverTimestamp()
      });

      // 2. If Artist, Create empty artist document under artists/{uid} or a unique ID
      if (role === 'artist') {
        const artistId = `artist-${uid}`;
        const newProfile = EMPTY_ARTIST_PROFILE(uid, name);
        newProfile.id = artistId;
        newProfile.contactDetails.name = name;
        newProfile.contactDetails.email = emailTrimmed;
        
        await setDoc(doc(db, 'artists', artistId), mapArtistToDoc(newProfile));
        setView('profile-edit');
      } else {
        // If Venue, Create empty venue document
        const venueId = `venue-${uid}`;
        await setDoc(doc(db, 'venues', venueId), {
          ownerId: uid,
          businessName: name,
          city: 'Tel Aviv',
          phone: '',
          createdAt: serverTimestamp()
        });
        setView('search');
      }
    } catch (err) {
      console.error("Firebase Register Error", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Check if user has role in db
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        setView(userData.role === 'artist' ? 'profile-edit' : 'search');
      } else {
        // Needs role selection
        setPendingGoogleUser(user);
        setView('register');
      }
    } catch (err) {
      console.error("Google login failed", err);
      throw err; // Rethrow to let the UI display specific error (like unauthorized-domain or popup-blocked)
    } finally {
      setIsLoading(false);
    }
  };

  const completeGoogleSignUp = async (role: 'artist' | 'venue', businessName?: string, city?: string, phone?: string): Promise<void> => {
    if (!pendingGoogleUser) return;
    try {
      setIsLoading(true);
      const uid = pendingGoogleUser.uid;
      const email = pendingGoogleUser.email || '';
      const name = pendingGoogleUser.displayName || 'Google User';

      // 1. Save users doc
      await setDoc(doc(db, 'users', uid), {
        uid: uid,
        email: email,
        role: role,
        fullName: name,
        createdAt: serverTimestamp()
      });

      // 2. Create specific role docs
      if (role === 'artist') {
        const artistId = `artist-${uid}`;
        const newProfile = EMPTY_ARTIST_PROFILE(uid, name);
        newProfile.id = artistId;
        newProfile.contactDetails.name = name;
        newProfile.contactDetails.email = email;
        
        await setDoc(doc(db, 'artists', artistId), mapArtistToDoc(newProfile));
        setView('profile-edit');
      } else {
        const venueId = `venue-${uid}`;
        await setDoc(doc(db, 'venues', venueId), {
          ownerId: uid,
          businessName: businessName || name,
          city: city || 'Tel Aviv',
          phone: phone || '',
          createdAt: serverTimestamp()
        });
        setView('search');
      }

      setPendingGoogleUser(null);
    } catch (err) {
      console.error("Failed to complete Google Signup", err);
    } finally {
      setIsLoading(false);
    }
  };

  const logoutUser = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await signOut(auth);
      setCurrentUser(null);
      setPendingGoogleUser(null);
      setView('home');
    } catch (err) {
      console.error("Logout Error", err);
    } finally {
      setIsLoading(false);
    }
  };

  const saveArtistProfile = async (updatedProfile: ArtistProfile): Promise<void> => {
    try {
      setIsLoading(true);
      const docRef = doc(db, 'artists', updatedProfile.id);
      await setDoc(docRef, mapArtistToDoc(updatedProfile), { merge: true });
      
      // Update local state immediately to be ultra responsive
      setArtists(prev => prev.map(art => art.id === updatedProfile.id ? updatedProfile : art));
    } catch (err) {
      console.error("Save Artist Profile Error", err);
    } finally {
      setIsLoading(false);
    }
  };

  const submitInquiry = async (newInq: Omit<Inquiry, 'id' | 'createdAt'>): Promise<void> => {
    try {
      setIsLoading(true);

      // Find the receiving artist's ownerId
      const targetArtist = artists.find(a => a.id === newInq.artistId);
      const artistOwnerId = targetArtist?.userId || '';

      const docData = {
        artistId: newInq.artistId,
        artistName: newInq.artistName,
        venueName: newInq.venueName,
        eventDate: newInq.eventDate,
        eventType: newInq.eventType,
        budget: Number(newInq.budget),
        message: newInq.message,
        contactEmail: newInq.contactEmail,
        contactPhone: newInq.contactPhone || '',
        
        venueUserId: currentUser?.id || 'guest',
        venueId: `venue-${currentUser?.id || 'guest'}`,
        artistOwnerId: artistOwnerId,
        status: 'pending',
        createdAt: serverTimestamp()
      };

      await addDoc(collection(db, 'inquiries'), docData);
    } catch (err) {
      console.error("Submit Inquiry Error", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppContext.Provider value={{
      language,
      dir,
      t,
      setLanguage,
      currentUser,
      setCurrentUser,
      artists,
      setArtists,
      inquiries,
      setInquiries,
      currentView,
      selectedArtistId,
      setView,
      isLoading,
      loginUser,
      registerUser,
      loginWithGoogle,
      logoutUser,
      saveArtistProfile,
      submitInquiry,
      pendingGoogleUser,
      setPendingGoogleUser,
      completeGoogleSignUp
    }}>
      <div dir={dir} className={`font-sans antialiased text-gray-900 bg-gray-50 min-h-screen selection:bg-indigo-500 selection:text-white transition-all duration-300`}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
