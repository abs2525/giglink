import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArtistProfile } from '../types';
import { REGIONS, GENRES, EVENT_TYPES } from '../translations';
import { 
  Music, ImageIcon, FileText, Share2, PhoneCall, Save, CheckCircle, 
  Sparkles, Eye, Upload, AlertCircle, Loader2, Calendar, LayoutGrid
} from 'lucide-react';
import { storage, ref, uploadBytes, getDownloadURL } from '../firebase';

export const ProfileEditView: React.FC = () => {
  const { currentUser, artists, saveArtistProfile, setView, t, language } = useApp();

  // Find the profile belonging to the logged-in artist user
  const userProfile = artists.find(art => art.userId === currentUser?.id) || artists[0];

  // Local Form state
  const [bandName, setBandName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedEventTypes, setSelectedEventTypes] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(1500);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [numMusicians, setNumMusicians] = useState(1);
  const [foundedYear, setFoundedYear] = useState<number | ''>('');
  const [status, setStatus] = useState<'draft' | 'published' | 'hidden'>('published');
  
  // Media & Assets
  const [coverImage, setCoverImage] = useState('');
  const [logo, setLogo] = useState('');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [audioInput, setAudioInput] = useState('');
  
  // Social Links
  const [facebook, setFacebook] = useState('');
  const [instagram, setInstagram] = useState('');
  const [spotify, setSpotify] = useState('');
  const [website, setWebsite] = useState('');

  // Structured Technical Rider
  const [micsCount, setMicsCount] = useState(2);
  const [monitorsCount, setMonitorsCount] = useState(2);
  const [mixerInputsCount, setMixerInputsCount] = useState(4);
  const [technicalNotes, setTechnicalNotes] = useState('');

  // Private contact details
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  // Upload progress and states
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // File Input Refs
  const logoInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop states
  const [isDraggingLogo, setIsDraggingLogo] = useState(false);
  const [isDraggingCover, setIsDraggingCover] = useState(false);

  // Load existing profile values into local state on load
  useEffect(() => {
    if (userProfile) {
      setBandName(userProfile.bandName || '');
      setShortDescription(userProfile.shortDescription || '');
      setSelectedGenres(userProfile.genres || []);
      setSelectedRegions(userProfile.regions || []);
      setSelectedEventTypes(userProfile.eventTypes || []);
      setMinPrice(userProfile.minPrice || 1500);
      setMaxPrice(userProfile.maxPrice || 5000);
      setNumMusicians(userProfile.numMusicians || 1);
      setFoundedYear(userProfile.foundedYear || '');
      setStatus(userProfile.status || (userProfile.isPublished ? 'published' : 'draft'));
      setCoverImage(userProfile.coverImage || '');
      setLogo(userProfile.logo || '');
      setYoutubeInput(userProfile.youtubeVideos?.join('\n') || '');
      setAudioInput(userProfile.audioLinks?.join('\n') || '');
      setFacebook(userProfile.socialLinks?.facebook || '');
      setInstagram(userProfile.socialLinks?.instagram || '');
      setSpotify(userProfile.socialLinks?.spotify || '');
      setWebsite(userProfile.socialLinks?.website || '');
      
      // Load structured technical rider values
      const structured = userProfile.technicalRiderStructured;
      setMicsCount(structured?.microphones || 2);
      setMonitorsCount(structured?.monitors || 2);
      setMixerInputsCount(structured?.mixerInputs || 4);
      setTechnicalNotes(structured?.notes || userProfile.technicalRider || '');

      setContactName(userProfile.contactDetails?.name || '');
      setContactEmail(userProfile.contactDetails?.email || '');
      setContactPhone(userProfile.contactDetails?.phone || '');
    }
  }, [userProfile]);

  // Load beautiful preset mock band helper
  const loadDemoPresets = () => {
    setBandName('The Midnight Groove Club');
    setShortDescription('An elite 5-piece live collective bringing a premium blend of vintage jazz, neo-soul rhythms, and high-tempo funk to private galas and high-profile clubs.');
    setSelectedGenres(['Jazz', 'Funk', 'Pop', 'Acoustic']);
    setSelectedRegions(['Tel Aviv', 'Center', 'North', 'South']);
    setSelectedEventTypes(['Wedding', 'Club Gig', 'Corporate Event', 'Private Party']);
    setMinPrice(4500);
    setMaxPrice(11000);
    setNumMusicians(5);
    setFoundedYear(2021);
    setStatus('published');
    setCoverImage('https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop');
    setLogo('https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=200&auto=format&fit=crop');
    setYoutubeInput('60_2bO4Wp8U\nJ_ub7Etch2U');
    setAudioInput('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3\nhttps://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3');
    setFacebook('https://facebook.com/midnightgroove');
    setInstagram('https://instagram.com/midnightgroove');
    setSpotify('https://open.spotify.com/artist/midnightgroove');
    setWebsite('https://midnightgrooveclub.com');
    
    setMicsCount(5);
    setMonitorsCount(3);
    setMixerInputsCount(8);
    setTechnicalNotes(`Stage Specifications:
- Dry stage, clear of flight cases, minimum 5 meters width.
- 5x Vocal Mic Stands (Boom).
- 2x Independent wedge monitors for lead vocal and horn.

Backline Requested:
- 1x Keyboard stand (double X).
- Drum kit (Kick, 2 toms, floor tom, 3 cymbal stands).
- Bass amplifier combo (Hartke / Ampeg).`);

    setContactName('Danielle Sharon');
    setContactEmail(currentUser?.email || 'booking@midnightgroove.co.il');
    setContactPhone('052-555-9011');
  };

  const handleGenreToggle = (genreEn: string) => {
    setSelectedGenres(prev => 
      prev.includes(genreEn) 
        ? prev.filter(g => g !== genreEn) 
        : [...prev, genreEn]
    );
  };

  const handleRegionToggle = (regionEn: string) => {
    setSelectedRegions(prev => 
      prev.includes(regionEn) 
        ? prev.filter(r => r !== regionEn) 
        : [...prev, regionEn]
    );
  };

  const handleEventTypeToggle = (typeEn: string) => {
    setSelectedEventTypes(prev => 
      prev.includes(typeEn) 
        ? prev.filter(t => t !== typeEn) 
        : [...prev, typeEn]
    );
  };

  // Upload handler for Logo or Cover
  const handleFileUpload = async (file: File, type: 'logo' | 'cover') => {
    if (!file) return;
    setUploadError('');
    if (type === 'logo') setIsUploadingLogo(true);
    else setIsUploadingCover(true);

    try {
      // Storage path structure: artists/{artistId}/logo/filename or artists/{artistId}/cover/filename
      const artistId = userProfile?.id || `artist-${currentUser?.id || Date.now()}`;
      const fileRef = ref(storage, `artists/${artistId}/${type}/${Date.now()}_${file.name}`);
      
      const snapshot = await uploadBytes(fileRef, file);
      const downloadUrl = await getDownloadURL(snapshot.ref);
      
      if (type === 'logo') setLogo(downloadUrl);
      else setCoverImage(downloadUrl);
    } catch (err: any) {
      console.error("Storage upload failed", err);
      setUploadError(`Storage upload failed: ${err.message || "Please check Firestore rule permission or bucket setup."}`);
    } finally {
      setIsUploadingLogo(false);
      setIsUploadingCover(false);
    }
  };

  // Drag over handlers
  const handleDragOver = (e: React.DragEvent, type: 'logo' | 'cover') => {
    e.preventDefault();
    if (type === 'logo') setIsDraggingLogo(true);
    else setIsDraggingCover(true);
  };

  const handleDragLeave = (type: 'logo' | 'cover') => {
    if (type === 'logo') setIsDraggingLogo(false);
    else setIsDraggingCover(false);
  };

  const handleDrop = async (e: React.DragEvent, type: 'logo' | 'cover') => {
    e.preventDefault();
    if (type === 'logo') setIsDraggingLogo(false);
    else setIsDraggingCover(false);

    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      await handleFileUpload(files[0], type);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    
    // Parse lines to array
    const youtubeVideos = youtubeInput.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    const audioLinks = audioInput.split('\n').map(line => line.trim()).filter(line => line.length > 0);

    const updatedProfile: ArtistProfile = {
      id: userProfile.id,
      userId: userProfile.userId,
      bandName,
      shortDescription,
      genres: selectedGenres,
      regions: selectedRegions,
      eventTypes: selectedEventTypes,
      minPrice,
      maxPrice,
      numMusicians,
      coverImage,
      logo,
      youtubeVideos,
      audioLinks,
      socialLinks: {
        facebook,
        instagram,
        spotify,
        website
      },
      technicalRider: technicalNotes,
      technicalRiderStructured: {
        microphones: micsCount,
        monitors: monitorsCount,
        mixerInputs: mixerInputsCount,
        notes: technicalNotes
      },
      contactDetails: {
        name: contactName,
        email: contactEmail,
        phone: contactPhone
      },
      isPublished: status === 'published',
      foundedYear: foundedYear === '' ? null : Number(foundedYear),
      status: status
    };

    try {
      await saveArtistProfile(updatedProfile);
      setSaveSuccess(true);
      setTimeout(() => {
        setSaveSuccess(false);
      }, 4000);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Save profile failed", err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 md:py-10 px-4 sm:px-6 animate-fade-in">
      <div className="space-y-8">
        
        {/* Header Dashboard Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">{t.editProfileTitle}</h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-2xl">{t.editProfileSubtitle}</p>
          </div>
          
          <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
            {/* Autofill helper */}
            <button
              type="button"
              onClick={loadDemoPresets}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-100/30 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={14} className="text-amber-600 animate-bounce" />
              <span>{t.useDemoImage}</span>
            </button>
            
            {/* View EPK link */}
            <button
              type="button"
              onClick={() => setView('profile-view', userProfile.id)}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Eye size={14} />
              <span>Preview EPK</span>
            </button>
          </div>
        </div>

        {saveSuccess && (
          <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl text-sm font-semibold flex items-center gap-2.5 border border-emerald-100 shadow-sm animate-scale-up">
            <CheckCircle size={20} className="text-emerald-600 shrink-0" />
            <span>{t.profileSavedSuccess}</span>
          </div>
        )}

        {uploadError && (
          <div className="bg-amber-50 text-amber-800 p-4 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 border border-amber-100 shadow-sm">
            <AlertCircle size={20} className="text-amber-600 shrink-0" />
            <span>{uploadError}</span>
          </div>
        )}

        {/* Core Form */}
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* Section 1: Basic Info & Stats */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <Music size={18} className="text-indigo-600" />
              <span>{t.basicInfo}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-bold text-gray-700 block">{t.bandNameLabel} *</label>
                <input
                  type="text"
                  required
                  value={bandName}
                  onChange={(e) => setBandName(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
                  placeholder="The Neon Pioneers"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.musiciansLabel} *</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="40"
                  value={numMusicians}
                  onChange={(e) => setNumMusicians(Number(e.target.value))}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">Founded Year</label>
                <input
                  type="number"
                  min="1900"
                  max="2026"
                  value={foundedYear}
                  onChange={(e) => setFoundedYear(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
                  placeholder="e.g. 2024"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">Visibility Status *</label>
                <select
                  required
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
                >
                  <option value="published">Published (Visible in Search)</option>
                  <option value="draft">Draft (Private / Editing)</option>
                  <option value="hidden">Hidden (Deactivated)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700 block">{t.shortDescLabel} *</label>
              <textarea
                required
                rows={2}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
                placeholder={t.shortDescPlaceholder}
              ></textarea>
            </div>

            {/* Price range bounds */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block">{t.budgetRange}</label>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-gray-400">{t.minPriceLabel}</span>
                  <input
                    type="number"
                    required
                    value={minPrice}
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-gray-400">{t.maxPriceLabel}</span>
                  <input
                    type="number"
                    required
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Genres selector */}
            <div className="space-y-2.5 pt-2">
              <label className="text-sm font-bold text-gray-700 block">{t.genresSelectLabel} *</label>
              <div className="flex flex-wrap gap-2">
                {GENRES.en.map((genreEn, i) => {
                  const localizedGenre = GENRES[language][i];
                  const isSelected = selectedGenres.includes(genreEn);
                  return (
                    <button
                      type="button"
                      key={genreEn}
                      onClick={() => handleGenreToggle(genreEn)}
                      className={`py-1.5 px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs shadow-indigo-100' 
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      {localizedGenre}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Regions selector */}
            <div className="space-y-2.5 pt-2">
              <label className="text-sm font-bold text-gray-700 block">{t.regionsSelectLabel} *</label>
              <div className="flex flex-wrap gap-2">
                {REGIONS.en.map((regionEn, i) => {
                  const localizedRegion = REGIONS[language][i];
                  const isSelected = selectedRegions.includes(regionEn);
                  return (
                    <button
                      type="button"
                      key={regionEn}
                      onClick={() => handleRegionToggle(regionEn)}
                      className={`py-1.5 px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs shadow-indigo-100' 
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      {localizedRegion}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event Types suitability selector */}
            <div className="space-y-2.5 pt-2">
              <label className="text-sm font-bold text-gray-700 block">Suitability Event Types *</label>
              <div className="flex flex-wrap gap-2">
                {EVENT_TYPES.en.map((typeEn, i) => {
                  const localizedType = EVENT_TYPES[language][i];
                  const isSelected = selectedEventTypes.includes(typeEn);
                  return (
                    <button
                      type="button"
                      key={typeEn}
                      onClick={() => handleEventTypeToggle(typeEn)}
                      className={`py-1.5 px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs shadow-indigo-100' 
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      {localizedType}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 2: Media, Drag & Drop Uploads */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <ImageIcon size={18} className="text-indigo-600" />
              <span>Media Assets & Drag-and-Drop Upload</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Logo drag/drop zone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 block">Band Logo Image</label>
                <div 
                  onDragOver={(e) => handleDragOver(e, 'logo')}
                  onDragLeave={() => handleDragLeave('logo')}
                  onDrop={(e) => handleDrop(e, 'logo')}
                  onClick={() => logoInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] ${
                    isDraggingLogo 
                      ? 'border-indigo-500 bg-indigo-50/50' 
                      : 'border-gray-200 hover:border-indigo-400 hover:bg-gray-50/50'
                  }`}
                >
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={logoInputRef}
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'logo')}
                  />
                  {isUploadingLogo ? (
                    <Loader2 className="animate-spin text-indigo-600 h-8 w-8 mb-2" />
                  ) : logo ? (
                    <img src={logo} alt="Logo preview" className="h-16 w-16 object-cover rounded-xl mb-2 border shadow-xs" referrerPolicy="no-referrer" />
                  ) : (
                    <Upload className="text-gray-400 h-8 w-8 mb-2" />
                  )}
                  <p className="text-xs font-bold text-gray-700">Drag & Drop or Click to upload Logo</p>
                  <p className="text-[10px] text-gray-400 mt-1">Recommended: square ratio</p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-gray-400 font-bold">Logo URL Backup</span>
                  <input
                    type="text"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    className="w-full py-1.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                    placeholder="https://..."
                  />
                </div>
              </div>

              {/* Cover drag/drop zone */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 block">Cover / Stage Banner Image</label>
                <div 
                  onDragOver={(e) => handleDragOver(e, 'cover')}
                  onDragLeave={() => handleDragLeave('cover')}
                  onDrop={(e) => handleDrop(e, 'cover')}
                  onClick={() => coverInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] ${
                    isDraggingCover 
                      ? 'border-indigo-500 bg-indigo-50/50' 
                      : 'border-gray-200 hover:border-indigo-400 hover:bg-gray-50/50'
                  }`}
                >
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={coverInputRef}
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], 'cover')}
                  />
                  {isUploadingCover ? (
                    <Loader2 className="animate-spin text-indigo-600 h-8 w-8 mb-2" />
                  ) : coverImage ? (
                    <img src={coverImage} alt="Cover preview" className="h-16 w-32 object-cover rounded-xl mb-2 border shadow-xs" referrerPolicy="no-referrer" />
                  ) : (
                    <Upload className="text-gray-400 h-8 w-8 mb-2" />
                  )}
                  <p className="text-xs font-bold text-gray-700">Drag & Drop or Click to upload Cover</p>
                  <p className="text-[10px] text-gray-400 mt-1">Recommended: high resolution landscape</p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-gray-400 font-bold">Cover Image URL Backup</span>
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    className="w-full py-1.5 px-3 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.youtubeLabel}</label>
                <textarea
                  rows={3}
                  value={youtubeInput}
                  onChange={(e) => setYoutubeInput(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm font-mono"
                  placeholder={t.youtubePlaceholder}
                ></textarea>
                <span className="text-[10px] text-gray-400 font-medium block">Provide complete YouTube URLs or 11-character video IDs. One per line.</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.audioLabel}</label>
                <textarea
                  rows={3}
                  value={audioInput}
                  onChange={(e) => setAudioInput(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm font-mono"
                  placeholder={t.audioPlaceholder}
                ></textarea>
                <span className="text-[10px] text-gray-400 font-medium block">Paste stream links (SoundHelix MP3, Spotify, or SoundCloud URLs). One per line.</span>
              </div>
            </div>
          </div>

          {/* Section 3: Technical Rider (Structured schema matching) */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <FileText size={18} className="text-indigo-600" />
              <span>Technical Rider Settings</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Required Microphones</label>
                <input
                  type="number"
                  min="0"
                  value={micsCount}
                  onChange={(e) => setMicsCount(Number(e.target.value))}
                  className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-sm font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Required Monitor Mixes</label>
                <input
                  type="number"
                  min="0"
                  value={monitorsCount}
                  onChange={(e) => setMonitorsCount(Number(e.target.value))}
                  className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-sm font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-600 block">Required Mixer Inputs (Channels)</label>
                <input
                  type="number"
                  min="0"
                  value={mixerInputsCount}
                  onChange={(e) => setMixerInputsCount(Number(e.target.value))}
                  className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-sm font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="text-sm font-bold text-gray-700 block">{t.socialFeeds}</label>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={facebook}
                    onChange={(e) => setFacebook(e.target.value)}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-xs"
                    placeholder="Facebook URL"
                  />
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-xs"
                    placeholder="Instagram URL"
                  />
                  <input
                    type="text"
                    value={spotify}
                    onChange={(e) => setSpotify(e.target.value)}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-xs"
                    placeholder="Spotify Artist URL"
                  />
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-xs"
                    placeholder="Official Website URL"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">Technical Backline & Additional Notes</label>
                <textarea
                  rows={7}
                  value={technicalNotes}
                  onChange={(e) => setTechnicalNotes(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-xs font-mono leading-relaxed resize-none"
                  placeholder={t.techRiderPlaceholder}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Section 4: Contact Booking (Private) */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-3">
              <PhoneCall size={18} className="text-indigo-600" />
              <span>{t.contactDetailsTitle.split('(')[0]}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.contactName} *</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm"
                  placeholder="Avi"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.contactEmail} *</label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm"
                  placeholder="contact@myband.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-700 block">{t.contactPhone} *</label>
                <input
                  type="text"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full py-2.5 px-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white text-sm"
                  placeholder="052-123-4567"
                />
              </div>
            </div>
          </div>

          {/* Sticky Saving Bar */}
          <div className="flex justify-end items-center gap-3 sticky bottom-4 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-gray-100 shadow-lg z-10">
            <button
              type="button"
              onClick={() => setView('profile-view', userProfile.id)}
              className="py-3 px-6 rounded-xl text-sm font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="py-3 px-8 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-indigo-100 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              id="profile-save-btn"
            >
              {isSaving ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>{t.saveProfileBtn}</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
