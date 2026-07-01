import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { REGIONS, GENRES, EVENT_TYPES } from '../translations';
import { Search, MapPin, Tag, CircleDollarSign, Users2, CalendarDays, Filter, X } from 'lucide-react';

export const SearchView: React.FC = () => {
  const { artists, language, setView, t } = useApp();

  // State filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedEventType, setSelectedEventType] = useState('');
  const [maxBudget, setMaxBudget] = useState<number>(15000);

  // Predefined bilingual options
  const regionsList = REGIONS[language];
  const genresList = GENRES[language];
  const eventTypesList = EVENT_TYPES[language];

  // Map Hebrew index options to general search matching
  // (We match elements by indices to make sure language toggles work perfectly)
  const getIndexMap = (enList: string[], heList: string[], selectedVal: string) => {
    if (!selectedVal) return -1;
    let idx = heList.indexOf(selectedVal);
    if (idx !== -1) return idx;
    return enList.indexOf(selectedVal);
  };

  const selectedRegionIdx = useMemo(() => {
    return getIndexMap(REGIONS.en, REGIONS.he, selectedRegion);
  }, [selectedRegion]);

  const selectedGenreIdx = useMemo(() => {
    return getIndexMap(GENRES.en, GENRES.he, selectedGenre);
  }, [selectedGenre]);

  const filteredArtists = useMemo(() => {
    return artists.filter(artist => {
      // Must be published to show up
      if (!artist.isPublished) return false;

      // Text Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = artist.bandName.toLowerCase().includes(query);
        const matchesDesc = artist.shortDescription.toLowerCase().includes(query);
        const matchesGenres = artist.genres.some(g => g.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesGenres) {
          return false;
        }
      }

      // Region Filter (using English index matching)
      if (selectedRegionIdx !== -1) {
        const targetEnRegion = REGIONS.en[selectedRegionIdx];
        const hasRegion = artist.regions.some(r => r.toLowerCase() === targetEnRegion.toLowerCase());
        if (!hasRegion) return false;
      }

      // Genre Filter (using English index matching)
      if (selectedGenreIdx !== -1) {
        const targetEnGenre = GENRES.en[selectedGenreIdx];
        const hasGenre = artist.genres.some(g => g.toLowerCase() === targetEnGenre.toLowerCase());
        if (!hasGenre) return false;
      }

      // Budget Filter (minimum price must be below or equal to maxBudget)
      if (artist.minPrice > maxBudget) {
        return false;
      }

      // Suitability for Event Type is always true or matches genres/descriptions implicitly
      return true;
    });
  }, [artists, searchQuery, selectedRegionIdx, selectedGenreIdx, maxBudget]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedRegion('');
    setSelectedGenre('');
    setSelectedEventType('');
    setMaxBudget(15000);
  };

  return (
    <div className="space-y-8 py-6 md:py-10 animate-fade-in">
      {/* Title block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center md:text-left rtl:md:text-right space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">{t.searchTitle}</h1>
          <p className="text-gray-500 max-w-2xl text-sm md:text-base">{t.searchSubtitle}</p>
        </div>
      </div>

      {/* Filter and Content section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 bg-white border border-gray-100 rounded-2xl p-6 shadow-xs h-fit space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <span className="font-bold text-gray-900 flex items-center gap-2">
                <Filter size={18} className="text-indigo-600" />
                <span>Filters</span>
              </span>
              <button 
                onClick={clearFilters}
                className="text-xs font-bold text-rose-600 hover:text-rose-800 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <X size={14} />
                <span>Reset</span>
              </button>
            </div>

            {/* Region Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                {t.locationLabel}
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
              >
                <option value="">{t.filterRegion}</option>
                {regionsList.map((region, i) => (
                  <option key={i} value={region}>{region}</option>
                ))}
              </select>
            </div>

            {/* Genre Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                {t.genresLabel}
              </label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
              >
                <option value="">{t.filterGenre}</option>
                {genresList.map((genre, i) => (
                  <option key={i} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            {/* Event Type Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                {t.eventTypeLabel}
              </label>
              <select
                value={selectedEventType}
                onChange={(e) => setSelectedEventType(e.target.value)}
                className="w-full py-2.5 px-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden text-sm transition-all"
              >
                <option value="">{t.filterEventType}</option>
                {eventTypesList.map((type, i) => (
                  <option key={i} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Budget Filter */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>{t.filterMaxBudget.split('(')[0]}</span>
                <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-mono text-sm">
                  {maxBudget === 15000 ? '15,000+' : maxBudget.toLocaleString()} ₪
                </span>
              </div>
              <input
                type="range"
                min="1500"
                max="15000"
                step="500"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-gray-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-bold">
                <span>1,500 ₪</span>
                <span>15,000+ ₪</span>
              </div>
            </div>
          </div>

          {/* Directory Listings */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Search Input Bar */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3.5 rtl:pl-0 rtl:pr-3.5 flex items-center text-gray-400 pointer-events-none">
                <Search size={20} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 rtl:pl-4 rtl:pr-11 py-3.5 bg-white border border-gray-200 rounded-2xl shadow-xs focus:border-indigo-500 focus:outline-hidden text-sm md:text-base transition-all"
                placeholder={t.searchPlaceholder}
                id="search-artists-query"
              />
            </div>

            {/* Count Tag */}
            <div className="text-xs text-gray-400 font-bold px-1">
              Showing {filteredArtists.length} {filteredArtists.length === 1 ? 'band' : 'bands'} based on filters
            </div>

            {/* Results Grid */}
            {filteredArtists.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArtists.map((artist) => {
                  // Pre-calculate localized chips
                  const artistGenresLocal = artist.genres.map(enG => {
                    const idx = GENRES.en.indexOf(enG);
                    return idx !== -1 ? GENRES[language][idx] : enG;
                  });

                  const artistRegionsLocal = artist.regions.map(enR => {
                    const idx = REGIONS.en.indexOf(enR);
                    return idx !== -1 ? REGIONS[language][idx] : enR;
                  });

                  return (
                    <div 
                      key={artist.id} 
                      className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-gray-100 hover:border-indigo-100 transition-all flex flex-col group h-full"
                    >
                      {/* Cover Photo Banner */}
                      <div className="relative h-44 bg-slate-100 overflow-hidden shrink-0">
                        <img 
                          src={artist.coverImage} 
                          alt={artist.bandName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
                        
                        {/* Budget Overlay Badge */}
                        <div className="absolute bottom-4 right-4 rtl:right-auto rtl:left-4 bg-white/95 backdrop-blur-xs py-1 px-3 rounded-full shadow-xs text-xs font-bold text-slate-900 font-mono">
                          {t.priceRange.replace('{{min}}', artist.minPrice.toString()).replace('{{max}}', artist.maxPrice.toString())}
                        </div>
                      </div>

                      {/* Info Body */}
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          {/* Title & Logo Header */}
                          <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 rounded-xl bg-white p-0.5 border border-gray-100 overflow-hidden shrink-0 shadow-xs">
                              <img 
                                src={artist.logo} 
                                alt={`${artist.bandName} logo`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover rounded-lg"
                              />
                            </div>
                            <div>
                              <h3 className="font-extrabold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors">
                                {artist.bandName}
                              </h3>
                              
                              {/* Musicians Count */}
                              <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold mt-0.5">
                                <Users2 size={13} className="text-gray-400" />
                                <span>
                                  {artist.numMusicians === 1 
                                    ? t.oneMusician 
                                    : t.musiciansCount.replace('{{count}}', artist.numMusicians.toString())}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Tagline Pitch */}
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 min-h-8">
                            {artist.shortDescription}
                          </p>

                          {/* Genre Badges */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {artistGenresLocal.map((genre, idx) => (
                              <span 
                                key={idx} 
                                className="bg-indigo-50/50 text-indigo-700 py-0.5 px-2.5 rounded-md text-[10px] font-bold"
                              >
                                {genre}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Location footer and Button */}
                        <div className="border-t border-gray-50 pt-4 flex items-center justify-between gap-2 shrink-0">
                          {/* Locations */}
                          <div className="flex items-center gap-1 text-[11px] text-gray-400 font-semibold truncate max-w-[50%]">
                            <MapPin size={12} className="text-indigo-400 shrink-0" />
                            <span className="truncate">{artistRegionsLocal.slice(0, 2).join(', ')}</span>
                          </div>

                          {/* Action Button */}
                          <button
                            onClick={() => setView('profile-view', artist.id)}
                            className="py-2 px-4 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors cursor-pointer shrink-0"
                          >
                            {t.viewEpk}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              // Empty State
              <div className="bg-white border border-dashed border-gray-200 rounded-3xl p-12 text-center max-w-xl mx-auto space-y-4">
                <div className="bg-gray-100 p-4 rounded-full w-fit mx-auto text-gray-400">
                  <X size={32} />
                </div>
                <h3 className="font-extrabold text-lg text-gray-900">{t.noArtistsFound.split('.')[0]}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t.noArtistsFound}
                </p>
                <button
                  onClick={clearFilters}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
