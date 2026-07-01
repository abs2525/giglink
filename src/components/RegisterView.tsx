import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Music, Building, Mail, Lock, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { getAuthErrorMessage } from '../utils/authErrors';

export const RegisterView: React.FC = () => {
  const { t, registerUser, loginWithGoogle, pendingGoogleUser, completeGoogleSignUp, setView, language } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'artist' | 'venue'>('artist');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Extra venue info for completing Google Sign-In or standard venue registry
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Tel Aviv');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError(t.invalidInquiry);
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    try {
      await registerUser(fullName, email, role);
    } catch (err: any) {
      setError(getAuthErrorMessage(err, language));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignUp = async () => {
    setError('');
    setIsSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(getAuthErrorMessage(err, language));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteGoogleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await completeGoogleSignUp(role, businessName || pendingGoogleUser?.displayName || '', city, phone);
    } catch (err: any) {
      setError(getAuthErrorMessage(err, language));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Google Sign-In role selection view
  if (pendingGoogleUser) {
    return (
      <div className="max-w-md mx-auto my-12 px-4 sm:px-6 animate-fade-in">
        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-100/50 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 py-1 px-3.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles size={12} className="animate-pulse" />
              <span>Google Account Connected</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Complete Profile</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              Hi, <span className="font-bold text-gray-800">{pendingGoogleUser.displayName}</span>! Select your role to activate your account.
            </p>
          </div>

          {error && (
            <div className="bg-amber-50 text-amber-800 p-3.5 rounded-xl text-sm font-semibold flex items-start gap-2 border border-amber-100">
              <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Role Cards */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-700 block">{t.roleLabel}</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('artist')}
                className={`p-4 rounded-2xl border text-left rtl:text-right flex flex-col gap-2 transition-all cursor-pointer ${
                  role === 'artist'
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className={`p-2 rounded-lg w-fit ${role === 'artist' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <Music size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-gray-900">Artist</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Publish EPK</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRole('venue')}
                className={`p-4 rounded-2xl border text-left rtl:text-right flex flex-col gap-2 transition-all cursor-pointer ${
                  role === 'venue'
                    ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className={`p-2 rounded-lg w-fit ${role === 'venue' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <Building size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-gray-900">Venue</h4>
                  <p className="text-[10px] text-gray-500 mt-1">Book Artists</p>
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleCompleteGoogleSignUp} className="space-y-4">
            {role === 'venue' && (
              <div className="space-y-3 p-4 bg-gray-50/50 rounded-2xl border border-gray-100 animate-scale-up">
                <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-wider block">Venue Details</h4>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-600">Business Name</label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-xs"
                    placeholder="Grand Concert Hall"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-xs"
                      placeholder="Tel Aviv"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">Phone</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full py-2 px-3 bg-white border border-gray-200 rounded-xl text-xs"
                      placeholder="054-000-0000"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <span>Complete Registration</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto my-12 px-4 sm:px-6 animate-fade-in">
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-100/50 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t.registerTitle}</h2>
          <p className="text-sm text-gray-500 leading-relaxed">{t.registerSubtitle}</p>
        </div>

        {/* Google Signup Button */}
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={isSubmitting}
          className="w-full py-3 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-indigo-300 text-gray-700 font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.47 14.99 1 12 1 7.35 1 3.37 3.65 1.39 7.5l3.92 3.04c.95-2.85 3.61-5.5 6.69-5.5z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.01 3.67-8.64z"
            />
            <path
              fill="#FBBC05"
              d="M5.31 10.54c-.24-.72-.37-1.48-.37-2.27s.13-1.55.37-2.27L1.39 2.96C.5 4.76 0 6.81 0 8.97c0 2.16.5 4.21 1.39 6.01l3.92-3.44z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.1.74-2.51 1.18-4.2 1.18-3.08 0-5.74-2.65-6.69-5.5L1.39 15.9c1.98 3.85 5.96 6.1 10.61 6.1z"
            />
          </svg>
          <span>Register with Google</span>
        </button>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold uppercase tracking-wider">Or email/password</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        {error && (
          <div className="bg-amber-50 text-amber-800 p-3.5 rounded-xl text-sm font-semibold flex items-start gap-2 border border-amber-100">
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Role Cards Selection */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-700 block">{t.roleLabel}</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Artist Card */}
            <button
              type="button"
              onClick={() => setRole('artist')}
              className={`p-4 rounded-2xl border text-left rtl:text-right flex flex-col gap-2 transition-all cursor-pointer ${
                role === 'artist'
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
              id="role-select-artist"
            >
              <div className={`p-2 rounded-lg w-fit ${role === 'artist' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Music size={18} />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-900">Artist / Band</h4>
                <p className="text-xs text-gray-500 mt-1">Create an EPK and receive inquiries.</p>
              </div>
            </button>

            {/* Venue Card */}
            <button
              type="button"
              onClick={() => setRole('venue')}
              className={`p-4 rounded-2xl border text-left rtl:text-right flex flex-col gap-2 transition-all cursor-pointer ${
                role === 'venue'
                  ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-600/10'
                  : 'border-gray-200 bg-white hover:bg-gray-50'
              }`}
              id="role-select-venue"
            >
              <div className={`p-2 rounded-lg w-fit ${role === 'venue' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                <Building size={18} />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-900">Venue / Event</h4>
                <p className="text-xs text-gray-500 mt-1">Browse acts and book musicians.</p>
              </div>
            </button>
          </div>
        </div>

        {/* Register Fields Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700 block">{t.fullName}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3 rtl:pl-0 rtl:pr-3 flex items-center text-gray-400 pointer-events-none">
                <User size={18} />
              </span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-3 rtl:pl-3 rtl:pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden transition-all text-sm"
                placeholder={role === 'artist' ? 'The Rockers' : 'Grand Pub Manager'}
                id="register-name-input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700 block">{t.email}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3 rtl:pl-0 rtl:pr-3 flex items-center text-gray-400 pointer-events-none">
                <Mail size={18} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-3 rtl:pl-3 rtl:pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden transition-all text-sm"
                placeholder="contact@example.com"
                id="register-email-input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-bold text-gray-700 block">{t.password}</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 rtl:left-auto rtl:right-0 pl-3 rtl:pl-0 rtl:pr-3 flex items-center text-gray-400 pointer-events-none">
                <Lock size={18} />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3 rtl:pl-3 rtl:pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-indigo-500 focus:outline-hidden transition-all text-sm"
                placeholder="••••••••"
                id="register-password-input"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer mt-2 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            id="register-submit-btn"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <span>{t.registerBtnSubmit}</span>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-6 text-center text-sm">
          <span className="text-gray-500">{t.hasAccount} </span>
          <button
            onClick={() => setView('login')}
            className="font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer hover:underline"
            id="register-to-login-btn"
          >
            {t.logInNow}
          </button>
        </div>
      </div>
    </div>
  );
};
