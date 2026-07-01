import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { REGIONS, GENRES, EVENT_TYPES } from '../translations';
import { 
  MapPin, Users, CircleDollarSign, Youtube, Radio, FileText, 
  Mail, Phone, Send, Facebook, Instagram, Music, Globe, CheckCircle, 
  Play, Pause, AlertCircle, Sparkles, Mic, Volume2, Sliders
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { selectedArtistId, artists, language, submitInquiry, t } = useApp();
  
  // Find current active artist
  const artist = artists.find(art => art.id === selectedArtistId) || artists[0];

  // Booking Form State
  const [venueName, setVenueName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Audio Player state
  const [activeAudioIdx, setActiveAudioIdx] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const togglePlayAudio = (idx: number, url: string) => {
    if (activeAudioIdx === idx) {
      if (playing) {
        audioRef.current?.pause();
        setPlaying(false);
      } else {
        audioRef.current?.play();
        setPlaying(true);
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setActiveAudioIdx(idx);
      setPlaying(true);
      // Create new audio element
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.play();
      audio.onended = () => {
        setPlaying(false);
        setActiveAudioIdx(null);
      };
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!venueName || !eventDate || !eventType || !budget || !contactEmail || !message) {
      setFormError(t.invalidInquiry);
      return;
    }

    setFormError('');
    submitInquiry({
      artistId: artist.id,
      artistName: artist.bandName,
      venueName,
      eventDate,
      eventType,
      budget: Number(budget),
      message,
      contactEmail,
      contactPhone
    });

    setFormSuccess(true);
    // Reset Form
    setVenueName('');
    setEventDate('');
    setEventType('');
    setBudget('');
    setMessage('');
    setContactEmail('');
    setContactPhone('');
  };

  // Pre-calculate localized text lists
  const artistGenresLocal = artist.genres.map(enG => {
    const idx = GENRES.en.indexOf(enG);
    return idx !== -1 ? GENRES[language][idx] : enG;
  });

  const artistRegionsLocal = artist.regions.map(enR => {
    const idx = REGIONS.en.indexOf(enR);
    return idx !== -1 ? REGIONS[language][idx] : enR;
  });

  const eventTypesLocal = (artist.eventTypes || []).map(enT => {
    const idx = EVENT_TYPES.en.indexOf(enT);
    return idx !== -1 ? EVENT_TYPES[language][idx] : enT;
  });

  // Extract clean youtube ID helper
  const getYoutubeEmbedUrl = (urlOrId: string) => {
    if (!urlOrId) return '';
    if (urlOrId.length === 11) return `https://www.youtube.com/embed/${urlOrId}`;
    
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = urlOrId.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : '';
  };

  return (
    <div className="space-y-10 pb-16 animate-fade-in">
      {/* 1. Cover Image Section */}
      <div className="relative h-64 sm:h-80 md:h-96 w-full bg-slate-900 overflow-hidden">
        <img 
          src={artist.coverImage} 
          alt={`${artist.bandName} cover`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/30 to-transparent"></div>
        
        {/* Overlay Title Metadata */}
        <div className="absolute bottom-6 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-end justify-between gap-6">
          <div className="flex gap-4 sm:gap-6 items-center text-left rtl:text-right w-full md:w-auto">
            {/* Logo */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white p-1 border-2 border-white overflow-hidden shrink-0 shadow-md">
              <img 
                src={artist.logo} 
                alt={`${artist.bandName} logo`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            
            <div className="space-y-1.5 text-white">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight drop-shadow-xs">
                {artist.bandName}
              </h1>
              <div className="flex flex-wrap gap-2 text-xs sm:text-sm text-slate-200">
                <span className="flex items-center gap-1">
                  <Users size={14} className="text-indigo-300" />
                  <span>
                    {artist.numMusicians === 1 
                      ? t.oneMusician 
                      : t.musiciansCount.replace('{{count}}', artist.numMusicians.toString())}
                  </span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-indigo-300" />
                  <span>{artistRegionsLocal.slice(0, 3).join(', ')}</span>
                </span>
                {artist.foundedYear && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Sparkles size={14} className="text-indigo-300" />
                      <span>Est. {artist.foundedYear}</span>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Pricing Tag */}
          <div className="bg-indigo-600/90 text-white backdrop-blur-xs py-2 px-5 rounded-2xl shadow-lg border border-indigo-500/30 font-mono text-center shrink-0 w-fit self-start md:self-end">
            <span className="text-[10px] uppercase font-bold text-indigo-200 block tracking-wider">{t.budgetLabel}</span>
            <span className="text-lg font-bold">
              {t.priceRange.replace('{{min}}', artist.minPrice.toString()).replace('{{max}}', artist.maxPrice.toString())}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main EPK Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT & CENTER: EPK Contents */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* About & Genres Card */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-3 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                  {t.aboutTheArtist}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {artist.shortDescription}
                </p>
              </div>

              {/* Suitabilities event types list */}
              {eventTypesLocal.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-gray-50">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Suitable For</span>
                  <div className="flex flex-wrap gap-1.5">
                    {eventTypesLocal.map((type, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-700 py-1 px-2.5 rounded-lg text-xs font-semibold">
                        ✓ {type}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Genre chips list */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">{t.genresLabel}</span>
                <div className="flex flex-wrap gap-2">
                  {artistGenresLocal.map((genre, i) => (
                    <span key={i} className="bg-indigo-50 text-indigo-700 py-1.5 px-3.5 rounded-xl text-xs font-bold shadow-xs">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Audio Section (Interactive Player!) */}
            {artist.audioLinks && artist.audioLinks.length > 0 && (
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-3 flex items-center gap-2">
                  <Radio size={20} className="text-indigo-600" />
                  {t.audioTracks}
                </h3>
                
                <div className="space-y-3">
                  {artist.audioLinks.map((trackUrl, idx) => {
                    const isCurrent = activeAudioIdx === idx;
                    return (
                      <div 
                        key={idx} 
                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                          isCurrent ? 'bg-indigo-50/50 border-indigo-200' : 'bg-gray-50/50 border-gray-100 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <button
                            onClick={() => togglePlayAudio(idx, trackUrl)}
                            className={`p-3 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                              isCurrent && playing ? 'bg-indigo-600 text-white animate-pulse' : 'bg-white text-indigo-600 shadow-sm'
                            }`}
                          >
                            {isCurrent && playing ? <Pause size={16} /> : <Play size={16} className="translate-x-0.5" />}
                          </button>
                          <div className="truncate text-left rtl:text-right">
                            <h4 className="text-sm font-bold text-gray-900 truncate">Audio Demo Track #{idx + 1}</h4>
                            <p className="text-[11px] text-gray-400 font-medium truncate">{trackUrl}</p>
                          </div>
                        </div>
                        
                        <div className="text-xs font-mono text-gray-400 font-semibold uppercase">
                          {isCurrent && playing ? 'playing' : 'stereo'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* YouTube Videos (Responsive Embeds) */}
            {artist.youtubeVideos && artist.youtubeVideos.length > 0 && (
              <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                <h3 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-3 flex items-center gap-2">
                  <Youtube size={20} className="text-rose-600" />
                  {t.videos}
                </h3>

                <div className="grid grid-cols-1 gap-6">
                  {artist.youtubeVideos.map((video, idx) => {
                    const embedUrl = getYoutubeEmbedUrl(video);
                    if (!embedUrl) return null;
                    return (
                      <div key={idx} className="space-y-2">
                        <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-xs">
                          <iframe
                            src={embedUrl}
                            title={`${artist.bandName} YouTube Live Performance ${idx + 1}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                          ></iframe>
                        </div>
                        <span className="text-xs font-semibold text-gray-400 px-1">Live demo clip #{idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Technical Rider details */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-3 flex items-center gap-2">
                <FileText size={20} className="text-indigo-600" />
                {t.technicalRiderTitle}
              </h3>

              {/* Structured Specifications Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Mic size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Microphones</span>
                    <span className="text-base font-extrabold text-gray-800 font-mono">
                      {artist.technicalRiderStructured?.microphones ?? 2}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Volume2 size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Monitor Mixes</span>
                    <span className="text-base font-extrabold text-gray-800 font-mono">
                      {artist.technicalRiderStructured?.monitors ?? 2}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Sliders size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Mixer Inputs</span>
                    <span className="text-base font-extrabold text-gray-800 font-mono">
                      {artist.technicalRiderStructured?.mixerInputs ?? 4}
                    </span>
                  </div>
                </div>
              </div>
              
              {artist.technicalRider && (
                <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl font-mono text-xs overflow-x-auto leading-relaxed max-h-[400px] border border-slate-800">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm">{artist.technicalRider}</pre>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: Inquiry Form & Socials */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Sticky contact Inquiry form */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-xl shadow-gray-100/50 space-y-6 sticky top-24">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-900">{t.contactArtistTitle}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{t.contactArtistSub}</p>
              </div>

              {formSuccess ? (
                <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl text-xs sm:text-sm font-semibold flex flex-col gap-3 border border-emerald-100 animate-scale-up">
                  <div className="flex items-start gap-2">
                    <CheckCircle size={18} className="shrink-0 mt-0.5 text-emerald-600" />
                    <span>{t.inquirySuccess.replace('{{bandName}}', artist.bandName)}</span>
                  </div>
                  <button
                    onClick={() => setFormSuccess(false)}
                    className="mt-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg cursor-pointer text-xs w-fit transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  {formError && (
                    <div className="bg-amber-50 text-amber-800 p-3 rounded-xl text-xs font-semibold flex items-start gap-1.5 border border-amber-100">
                      <AlertCircle size={15} className="shrink-0 mt-0.5 text-amber-600" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.venueNameLabel} *</label>
                    <input
                      type="text"
                      required
                      value={venueName}
                      onChange={(e) => setVenueName(e.target.value)}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all"
                      placeholder="My Venue Bar / Wedding Hall"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.eventDateLabel} *</label>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.eventTypeLabel} *</label>
                      <select
                        required
                        value={eventType}
                        onChange={(e) => setEventType(e.target.value)}
                        className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all"
                      >
                        <option value="">Select...</option>
                        {EVENT_TYPES[language].map((type, i) => (
                          <option key={i} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.offeredBudgetLabel} *</label>
                    <input
                      type="number"
                      required
                      min={artist.minPrice}
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all font-mono"
                      placeholder={`Min: ${artist.minPrice} ₪`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.email} *</label>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all"
                      placeholder="manager@myvenue.co.il"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.contactPhoneShort}</label>
                    <input
                      type="text"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all"
                      placeholder="054-000-0000"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">{t.messageLabel.split('(')[0]} *</label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full py-2 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-xs transition-all resize-none"
                      placeholder={t.messagePlaceholder}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md hover:shadow-indigo-100 transition-colors cursor-pointer text-xs flex items-center justify-center gap-1.5 mt-2"
                  >
                    <Send size={14} />
                    <span>{t.submitInquiry}</span>
                  </button>
                </form>
              )}

              {/* Social links block */}
              <div className="border-t border-gray-100 pt-6 space-y-3">
                <h4 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider">{t.socialsTitle}</h4>
                <div className="flex gap-2.5">
                  {artist.socialLinks.facebook && (
                    <a 
                      href={artist.socialLinks.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-2.5 bg-gray-50 text-indigo-600 hover:bg-indigo-50 hover:scale-110 rounded-xl transition-all shadow-xs"
                    >
                      <Facebook size={16} />
                    </a>
                  )}
                  {artist.socialLinks.instagram && (
                    <a 
                      href={artist.socialLinks.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-2.5 bg-gray-50 text-indigo-600 hover:bg-indigo-50 hover:scale-110 rounded-xl transition-all shadow-xs"
                    >
                      <Instagram size={16} />
                    </a>
                  )}
                  {artist.socialLinks.spotify && (
                    <a 
                      href={artist.socialLinks.spotify} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-2.5 bg-gray-50 text-indigo-600 hover:bg-indigo-50 hover:scale-110 rounded-xl transition-all shadow-xs"
                    >
                      <Music size={16} />
                    </a>
                  )}
                  {artist.socialLinks.website && (
                    <a 
                      href={artist.socialLinks.website} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-2.5 bg-gray-50 text-indigo-600 hover:bg-indigo-50 hover:scale-110 rounded-xl transition-all shadow-xs"
                    >
                      <Globe size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
