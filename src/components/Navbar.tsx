import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, Globe, User, LogIn, ClipboardList, LogOut, Search, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { language, setLanguage, currentUser, logoutUser, currentView, setView, t, dir } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'he' : 'en');
  };

  const navigate = (view: string, artistId: string | null = null) => {
    setView(view, artistId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <button 
              onClick={() => navigate('home')}
              className="flex items-center space-x-2 rtl:space-x-reverse cursor-pointer group"
              id="nav-logo-btn"
            >
              <div className="bg-gradient-to-tr from-indigo-600 to-violet-500 text-white p-2 rounded-xl shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
                <span className="font-mono text-sm font-bold tracking-wider">GL</span>
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-700 to-violet-600 bg-clip-text text-transparent">
                {t.brandName}
              </span>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
            <button
              onClick={() => navigate('home')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                currentView === 'home' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
              id="desktop-nav-home"
            >
              <Home size={16} />
              {t.home}
            </button>

            <button
              onClick={() => navigate('search')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                currentView === 'search' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
              }`}
              id="desktop-nav-search"
            >
              <Search size={16} />
              {t.searchArtists}
            </button>

            {/* Dynamic tabs based on auth */}
            {currentUser && currentUser.role === 'artist' && (
              <>
                <button
                  onClick={() => navigate('profile-edit')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    currentView === 'profile-edit' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                  id="desktop-nav-edit-profile"
                >
                  <User size={16} />
                  {t.editProfile}
                </button>
                
                <button
                  onClick={() => navigate('inquiries')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    currentView === 'inquiries' ? 'text-indigo-600 bg-indigo-50/50' : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                  id="desktop-nav-inquiries"
                >
                  <ClipboardList size={16} />
                  {t.inquiries}
                </button>
              </>
            )}

            {/* Language Switcher */}
            <button
              onClick={handleLanguageToggle}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer flex items-center gap-1.5 ml-2 rtl:mr-2"
              id="desktop-language-toggle"
            >
              <Globe size={14} className="text-gray-500" />
              {t.languageName}
            </button>

            {/* User Session Buttons */}
            {currentUser ? (
              <div className="flex items-center gap-3 border-l pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3 border-gray-100">
                <span className="text-xs bg-indigo-50 text-indigo-700 py-1 px-2.5 rounded-full font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                  {currentUser.name}
                </span>
                <button
                  onClick={logoutUser}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer flex items-center gap-1.5"
                  id="desktop-nav-logout"
                >
                  <LogOut size={16} />
                  {t.logout}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 border-l pl-3 rtl:border-l-0 rtl:border-r rtl:pl-0 rtl:pr-3 border-gray-100">
                <button
                  onClick={() => navigate('login')}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-indigo-600 hover:bg-indigo-50/50 transition-colors cursor-pointer"
                  id="desktop-nav-login"
                >
                  {t.login}
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition-all cursor-pointer"
                  id="desktop-nav-register"
                >
                  {t.register}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden gap-2">
            <button
              onClick={handleLanguageToggle}
              className="p-1.5 rounded-lg text-xs font-semibold bg-gray-100 text-gray-700 cursor-pointer flex items-center gap-1"
              id="mobile-language-toggle"
            >
              <Globe size={14} />
              {language === 'en' ? 'עב' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-gray-100 cursor-pointer"
              id="mobile-menu-hamburger"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pt-2 pb-4 space-y-2 animate-fade-in">
          <button
            onClick={() => navigate('home')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
              currentView === 'home' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
            }`}
            id="mobile-nav-home"
          >
            <Home size={18} />
            {t.home}
          </button>

          <button
            onClick={() => navigate('search')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
              currentView === 'search' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
            }`}
            id="mobile-nav-search"
          >
            <Search size={18} />
            {t.searchArtists}
          </button>

          {currentUser && currentUser.role === 'artist' && (
            <>
              <button
                onClick={() => navigate('profile-edit')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                  currentView === 'profile-edit' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
                }`}
                id="mobile-nav-edit-profile"
              >
                <User size={18} />
                {t.editProfile}
              </button>
              
              <button
                onClick={() => navigate('inquiries')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                  currentView === 'inquiries' ? 'text-indigo-600 bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
                }`}
                id="mobile-nav-inquiries"
              >
                <ClipboardList size={18} />
                {t.inquiries}
              </button>
            </>
          )}

          <div className="pt-4 border-t border-gray-100">
            {currentUser ? (
              <div className="space-y-3">
                <div className="px-3 py-1.5 bg-indigo-50 text-indigo-800 text-sm font-semibold rounded-lg">
                  {currentUser.name} ({currentUser.role === 'artist' ? t.artistRole.split('(')[0] : t.venueRole.split('(')[0]})
                </div>
                <button
                  onClick={logoutUser}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                  id="mobile-nav-logout"
                >
                  <LogOut size={18} />
                  {t.logout}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => navigate('login')}
                  className="w-full text-center px-4 py-2.5 rounded-lg text-base font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 cursor-pointer"
                  id="mobile-nav-login"
                >
                  {t.login}
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="w-full text-center px-4 py-2.5 rounded-lg text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer"
                  id="mobile-nav-register"
                >
                  {t.register}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
