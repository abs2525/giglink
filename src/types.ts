export type UserRole = 'artist' | 'venue' | 'guest';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  artistProfileId?: string;
  isNewGoogleUser?: boolean;
}

export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  spotify?: string;
  youtube?: string;
  website?: string;
}

export interface ContactDetails {
  name: string;
  email: string;
  phone: string;
}

export interface TechnicalRiderStructured {
  microphones: number;
  monitors: number;
  mixerInputs: number;
  notes: string;
}

export interface ArtistProfile {
  id: string;
  userId: string;
  bandName: string;
  shortDescription: string;
  genres: string[];
  regions: string[];
  minPrice: number;
  maxPrice: number;
  numMusicians: number;
  coverImage: string;
  logo: string;
  youtubeVideos: string[]; // List of YouTube video IDs or URLs
  audioLinks: string[]; // Audio URLs (e.g., SoundCloud/Spotify/Direct)
  socialLinks: SocialLinks;
  technicalRider: string;
  contactDetails: ContactDetails;
  isPublished: boolean;
  
  // New Firebase-specific fields for exact match
  eventTypes?: string[];
  foundedYear?: number | null;
  status?: 'draft' | 'published' | 'hidden';
  technicalRiderStructured?: TechnicalRiderStructured;
}

export interface VenueProfile {
  id: string;
  ownerId: string;
  businessName: string;
  city: string;
  phone: string;
  createdAt?: string;
}

export interface Inquiry {
  id: string;
  artistId: string;
  artistName: string;
  venueName: string;
  eventDate: string;
  eventType: string;
  budget: number;
  message: string;
  contactEmail: string;
  contactPhone: string;
  createdAt: string;
  
  // New Firebase fields
  venueId?: string;
  venueUserId?: string;
  artistOwnerId?: string;
  status?: 'pending' | 'accepted' | 'rejected';
}

export type Language = 'en' | 'he';

export interface SearchFilters {
  region: string;
  genre: string;
  maxBudget: string;
  eventType: string;
  musiciansCount: string;
  searchQuery: string;
}

