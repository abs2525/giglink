import { ArtistProfile, Inquiry } from './types';

export const INITIAL_ARTISTS: ArtistProfile[] = [
  {
    id: 'artist-1',
    userId: 'user-artist-1',
    bandName: 'The Echo Wave',
    shortDescription: 'High-energy indie rock and alternative rock live experience with massive stadium-grade choruses and engaging crowd interaction.',
    genres: ['Rock', 'Indie', 'Folk'],
    regions: ['Tel Aviv', 'Center', 'Sharon', 'North'],
    minPrice: 3500,
    maxPrice: 8000,
    numMusicians: 4,
    coverImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop',
    youtubeVideos: ['J_ub7Etch2U', '60_2bO4Wp8U'],
    audioLinks: [
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
    ],
    socialLinks: {
      facebook: 'https://facebook.com/echowave',
      instagram: 'https://instagram.com/echowave',
      spotify: 'https://open.spotify.com/artist/example',
      youtube: 'https://youtube.com/echowave',
      website: 'https://echowaveband.com'
    },
    technicalRider: `Stage Requirements:
- 4x6m flat, stable stage area.
- 4 separate monitor mixes (3x floor wedges, 1x IEM system).

Audio Inputs:
- Ch 1: Kick Drum (e902 or D6)
- Ch 2: Snare Top (SM57)
- Ch 3: Snare Bottom (SM57)
- Ch 4: Hi-Hat (KM184 or SM81)
- Ch 5: Rack Tom (e604)
- Ch 6: Floor Tom (e604)
- Ch 7: Bass Guitar DI (Radial ProDI)
- Ch 8: Electric Guitar Left (SM57)
- Ch 9: Electric Guitar Right (e906)
- Ch 10: Keyboard DI Left
- Ch 11: Keyboard DI Right
- Ch 12: Lead Vocal (Beta 58A)
- Ch 13: Backing Vocal (SM58)

Backline requested if flying:
- Ampeg SVT-CL bass rig.
- Fender Twin Reverb guitar amp.
- DW Collectors series drum kit.`,
    contactDetails: {
      name: 'Yossi Levi (Band Leader)',
      email: 'booking@echowaveband.com',
      phone: '054-123-4567'
    },
    isPublished: true
  },
  {
    id: 'artist-2',
    userId: 'user-artist-2',
    bandName: 'Luna & The Golden Duo',
    shortDescription: 'Warm acoustic covers and intimate ambient live soundtracks for premium boutique weddings, garden parties, and reception spaces.',
    genres: ['Acoustic', 'Pop', 'Jazz', 'Folk'],
    regions: ['Center', 'Tel Aviv', 'Jerusalem', 'South', 'Sharon'],
    minPrice: 2000,
    maxPrice: 4500,
    numMusicians: 2,
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=200&auto=format&fit=crop',
    youtubeVideos: ['kJQP7kiw5Fk'],
    audioLinks: [
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
    ],
    socialLinks: {
      instagram: 'https://instagram.com/lunagoldenduo',
      spotify: 'https://open.spotify.com/artist/example2',
      website: 'https://lunagoldenduo.com'
    },
    technicalRider: `Intimate Setup Requirements:
- Space size: 3x3 meters minimum.
- 2x clean 220V power outlets nearby.
- 2x Monitor Wedges (can share a single mix if necessary).

Audio Inputs & Microphones:
- Ch 1: Vocal Lead (Luna) - Shure Beta 58A / Neumann KMS 105 (provided by us)
- Ch 2: Acoustic Guitar DI - Active Radial DI (provided by us)
- Ch 3: Backing Vocal (Guitarist) - Shure SM58
- Ch 4: Percussion Pad DI - Stereo/Mono DI

PA System:
- For crowds up to 150 people, we can bring our own premium Column PA (RCF EVOX 8) for an additional 400 ₪.`,
    contactDetails: {
      name: 'Luna Alon',
      email: 'luna@lunaduo.com',
      phone: '052-987-6543'
    },
    isPublished: true
  },
  {
    id: 'artist-3',
    userId: 'user-artist-3',
    bandName: 'Beat Fusion Collective',
    shortDescription: 'Unmatched progressive electronic and live instrumental fusion. Bridging club-ready synth rhythms with soaring live electric saxophone solos.',
    genres: ['Electronic', 'Funk', 'Jazz'],
    regions: ['Tel Aviv', 'Center', 'Haifa', 'North', 'Eilat'],
    minPrice: 5000,
    maxPrice: 12000,
    numMusicians: 3,
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=200&auto=format&fit=crop',
    youtubeVideos: ['J_ub7Etch2U'],
    audioLinks: [
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3'
    ],
    socialLinks: {
      facebook: 'https://facebook.com/beatfusion',
      instagram: 'https://instagram.com/beatfusion',
      spotify: 'https://spotify.com/beatfusion'
    },
    technicalRider: `Electronic / Live Setup Requirements:
- 1x Large DJ table or console riser (minimum 2 meters width).
- 3 separate power lines on individual breakers.
- Professional sub-bass system is mandatory.

Audio Inputs:
- Ch 1-2: DJ Mixer Master Out (XLR Left/Right)
- Ch 3-4: Live Synth / Ableton Push (Stereo DI Box)
- Ch 5: Wireless Saxophone Clip Mic (Shure Beta 98 H/C - provided by us)
- Ch 6: Live Vocal FX Processor (DI Out)

Monitors:
- Stereo DJ booth monitors (adjustable from our mixer).
- 1x Vocal monitor wedge.`,
    contactDetails: {
      name: 'Gal Ronen',
      email: 'gal@beatfusion.co.il',
      phone: '050-777-8899'
    },
    isPublished: true
  },
  {
    id: 'artist-4',
    userId: 'user-artist-4',
    bandName: 'HaYasmine Ensemble',
    shortDescription: 'Captivating authentic Mizrahi, Mediterranean pop, and traditional Middle Eastern acoustic melodies. Full festive band for weddings, hennas, and massive community stages.',
    genres: ['Mizrahi', 'Pop', 'Acoustic'],
    regions: ['South', 'Jerusalem', 'Center', 'Tel Aviv', 'North'],
    minPrice: 6000,
    maxPrice: 15000,
    numMusicians: 6,
    coverImage: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=1200&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=200&auto=format&fit=crop',
    youtubeVideos: ['60_2bO4Wp8U'],
    audioLinks: [
      'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3'
    ],
    socialLinks: {
      facebook: 'https://facebook.com/yasmine_ensemble',
      instagram: 'https://instagram.com/yasmine_ensemble'
    },
    technicalRider: `Traditional & Electric Stage Setup:
- Stage dimensions: Minimum 6x4m.
- 5x individual wedge monitor mixes.

Audio Inputs:
- Ch 1: Oud (DI Box)
- Ch 2: Violin (Wireless DI or condenser mic)
- Ch 3: Darbuka (SM57 or Beta 57)
- Ch 4: Frame Drum/Riq (e614 or SM81)
- Ch 5: Bass Guitar DI
- Ch 6: Kanun (Dual condenser mics on boom stands)
- Ch 7: Keyboard 1 DI Left/Right
- Ch 8: Lead Vocal (Beta 58A)
- Ch 9: Chorus Vocal 1 (SM58)
- Ch 10: Chorus Vocal 2 (SM58)

Backline requested:
- Professional Korg PA4X or PA5X arranger keyboard with stand.
- 1x Adjustable percussion seat.`,
    contactDetails: {
      name: 'Avi Cohen',
      email: 'avi@hayasmine.co.il',
      phone: '053-555-4422'
    },
    isPublished: true
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inquiry-1',
    artistId: 'artist-1',
    artistName: 'The Echo Wave',
    venueName: 'The Barby Club',
    eventDate: '2026-09-12',
    eventType: 'Club Gig',
    budget: 6500,
    message: 'We are looking to host you for our Thursday indie night series. We have an in-house d&b audio sound system, full monitor packages, and full lighting. Let us know if this date works for your schedule!',
    contactEmail: 'booking@barby.co.il',
    contactPhone: '03-518-8188',
    createdAt: '2026-06-30T14:30:00Z'
  },
  {
    id: 'inquiry-2',
    artistId: 'artist-2',
    artistName: 'Luna & The Golden Duo',
    venueName: 'Villa Rose Weddings',
    eventDate: '2026-08-22',
    eventType: 'Wedding',
    budget: 4000,
    message: 'We loved your reception covers! This is an intimate garden wedding for 120 guests. We would love you to play during the guest reception (1.5 hours). Standard PA is available on-site, but you are welcome to bring yours.',
    contactEmail: 'shir@villarose.co.il',
    contactPhone: '050-444-5566',
    createdAt: '2026-07-01T08:15:00Z'
  }
];

export const EMPTY_ARTIST_PROFILE = (userId: string, bandName: string = ''): ArtistProfile => ({
  id: `artist-${Date.now()}`,
  userId,
  bandName,
  shortDescription: '',
  genres: [],
  regions: [],
  minPrice: 1500,
  maxPrice: 5000,
  numMusicians: 1,
  coverImage: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop',
  logo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200&auto=format&fit=crop',
  youtubeVideos: [],
  audioLinks: [],
  socialLinks: {
    facebook: '',
    instagram: '',
    spotify: '',
    youtube: '',
    website: ''
  },
  technicalRider: '',
  contactDetails: {
    name: '',
    email: '',
    phone: ''
  },
  isPublished: false
});
