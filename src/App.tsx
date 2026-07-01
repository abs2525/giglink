import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { LoginView } from './components/LoginView';
import { RegisterView } from './components/RegisterView';
import { ProfileView } from './components/ProfileView';
import { ProfileEditView } from './components/ProfileEditView';
import { InquiriesView } from './components/InquiriesView';
import { Calendar, Globe, Mail, MapPin } from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentView, t, setView } = useApp();

  // Render the active view
  const renderActiveView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'search':
        return <SearchView />;
      case 'login':
        return <LoginView />;
      case 'register':
        return <RegisterView />;
      case 'profile-view':
        return <ProfileView />;
      case 'profile-edit':
        return <ProfileEditView />;
      case 'inquiries':
        return <InquiriesView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Navigation Header */}
      <Navbar />

      {/* Main Content View Port */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* Aesthetic Bilingual Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 text-sm text-gray-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo and Pitch */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="bg-indigo-600 text-white p-1.5 rounded-lg font-mono text-xs font-bold">
                  GL
                </div>
                <span className="text-lg font-extrabold text-gray-900 tracking-tight">
                  {t.brandName}
                </span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
                The modern Electronic Press Kit (EPK) network tailoring live performance catalogs and simplified, direct booking workflows for independent music bands and event organizers.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => setView('home')} className="hover:text-indigo-600 transition-colors cursor-pointer">
                    {t.home}
                  </button>
                </li>
                <li>
                  <button onClick={() => setView('search')} className="hover:text-indigo-600 transition-colors cursor-pointer">
                    {t.searchArtists}
                  </button>
                </li>
                <li>
                  <button onClick={() => setView('login')} className="hover:text-indigo-600 transition-colors cursor-pointer">
                    {t.login}
                  </button>
                </li>
                <li>
                  <button onClick={() => setView('register')} className="hover:text-indigo-600 transition-colors cursor-pointer">
                    {t.register}
                  </button>
                </li>
              </ul>
            </div>

            {/* System details */}
            <div className="space-y-3">
              <h4 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">Local Standards</h4>
              <div className="space-y-2 text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Globe size={13} className="text-indigo-500" />
                  <span>Dual English & Hebrew Layouts</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-indigo-500" />
                  <span>National Coverage</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-indigo-500" />
                  <span>Summer 2026 Season Booking</span>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright and legal notices */}
          <div className="border-t border-gray-50 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <span>© 2026 GigLink. All rights reserved.</span>
            <span className="bg-indigo-50/50 text-indigo-700 py-1 px-3 rounded-md font-semibold font-mono">
              MVP Frontend Prototype Stage
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
