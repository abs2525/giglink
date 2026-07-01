import React from 'react';
import { useApp } from '../context/AppContext';
import { Music, MapPin, Radio, Calendar, Users, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const HomeView: React.FC = () => {
  const { t, setView, currentUser } = useApp();

  return (
    <div className="space-y-16 py-8 md:py-12 animate-fade-in">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Tagline/badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full uppercase tracking-wider">
            <Radio size={12} className="animate-pulse" />
            <span>GigLink Live Platform MVP</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed">
            {t.heroSub}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => setView('search')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg hover:shadow-indigo-100 transform hover:-translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-2"
              id="home-cta-find-artist"
            >
              <Music size={18} />
              {t.findArtistBtn}
            </button>
            
            {!currentUser && (
              <button
                onClick={() => setView('register')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-white hover:bg-gray-50 text-indigo-700 border border-gray-200 hover:border-indigo-300 shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                id="home-cta-register"
              >
                <Users size={18} />
                {t.registerBtn}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Board */}
      <div className="bg-white border-y border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2 p-4">
              <div className="text-4xl font-extrabold text-indigo-600">45+</div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{t.statsArtists}</div>
            </div>
            <div className="space-y-2 p-4 border-t md:border-t-0 md:border-x border-gray-100">
              <div className="text-4xl font-extrabold text-indigo-600">30+</div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{t.statsVenues}</div>
            </div>
            <div className="space-y-2 p-4 border-t md:border-t-0">
              <div className="text-4xl font-extrabold text-indigo-600">180+</div>
              <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">{t.statsConnections}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Sections Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t.howItWorks}</h2>
          <div className="w-16 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Artist Card Section */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 lg:p-10 shadow-xs flex flex-col justify-between hover:border-indigo-100 transition-all group">
            <div className="space-y-6">
              <div className="bg-indigo-50 text-indigo-600 p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                <Music size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{t.artistSectionTitle}</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                {t.artistSectionText}
              </p>
              
              <ul className="space-y-3 pt-2 text-sm text-gray-600">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Build an EPK with songs, technical backlines, and YouTube live videos.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>State your minimum performance fees transparently to pre-qualify clients.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Accept and store structured booking queries inside your dashboard.</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => setView(currentUser?.role === 'artist' ? 'profile-edit' : 'register')}
                className="w-full text-center py-3 px-6 rounded-xl font-bold bg-gray-50 hover:bg-indigo-50 text-indigo-700 transition-all border border-gray-100 hover:border-indigo-200 cursor-pointer text-sm"
              >
                {currentUser?.role === 'artist' ? t.editProfile : t.registerBtn}
              </button>
            </div>
          </div>

          {/* Venue Card Section */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 lg:p-10 shadow-xs flex flex-col justify-between hover:border-indigo-100 transition-all group">
            <div className="space-y-6">
              <div className="bg-indigo-50 text-indigo-600 p-4 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                <Calendar size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">{t.venueSectionTitle}</h3>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                {t.venueSectionText}
              </p>

              <ul className="space-y-3 pt-2 text-sm text-gray-600">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Apply instant region, budget, genre, and instrument filters.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Inspect embedded live tracks and technical riders on a single screen.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Submit standard, direct inquiries without committing to broker fees.</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={() => setView('search')}
                className="w-full text-center py-3 px-6 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md hover:shadow-indigo-100 transition-all cursor-pointer text-sm"
              >
                {t.findArtistBtn}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-slate-900 text-white rounded-3xl p-8 text-center md:text-left rtl:md:text-right">
          <div className="flex flex-col md:flex-row items-center gap-4 p-4">
            <div className="bg-indigo-500/10 p-3 rounded-full text-indigo-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-base">Direct Artist Connection</h4>
              <p className="text-xs text-slate-400 mt-1">Zero broker or agent commission fees. Deal directly.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 border-t sm:border-t-0 sm:border-x border-slate-800">
            <div className="bg-indigo-500/10 p-3 rounded-full text-indigo-400">
              <HeartHandshake size={24} />
            </div>
            <div>
              <h4 className="font-bold text-base">Verified EPK Quality</h4>
              <p className="text-xs text-slate-400 mt-1">All profiles showcase authentic live recordings and rider needs.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 border-t sm:border-t-0">
            <div className="bg-indigo-500/10 p-3 rounded-full text-indigo-400">
              <Users size={24} />
            </div>
            <div>
              <h4 className="font-bold text-base">Built for the Local Scene</h4>
              <p className="text-xs text-slate-400 mt-1">Fully tailored layout supporting English and Hebrew RTL natively.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
