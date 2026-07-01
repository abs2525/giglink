import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, Music, Building, AlertCircle, Loader2 } from 'lucide-react';
import { getAuthErrorMessage } from '../utils/authErrors';

export const LoginView: React.FC = () => {
  const { t, loginUser, loginWithGoogle, setView, language } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123'); // Default mock password for seamless demo
  const [role, setRole] = useState<'artist' | 'venue'>('artist');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError(t.invalidInquiry);
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    try {
      const success = await loginUser(email, role);
      if (!success) {
        setError('Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      setError(getAuthErrorMessage(err, language));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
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

  return (
    <div className="max-w-md mx-auto my-12 px-4 sm:px-6 animate-fade-in">
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-100/50 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{t.loginTitle}</h2>
          <p className="text-sm text-gray-500 leading-relaxed">{t.loginSubtitle}</p>
        </div>

        {/* Google Sign-In Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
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
          <span>Continue with Google</span>
        </button>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-100"></div>
          <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold uppercase tracking-wider">Or email/password</span>
          <div className="flex-grow border-t border-gray-100"></div>
        </div>

        {/* Role Switch Tabs */}
        <div className="bg-gray-100 p-1.5 rounded-xl grid grid-cols-2 gap-1.5 text-center text-sm font-semibold">
          <button
            type="button"
            onClick={() => setRole('artist')}
            className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              role === 'artist' 
                ? 'bg-white text-indigo-700 shadow-xs' 
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
            }`}
          >
            <Music size={16} />
            <span>Artist / Band</span>
          </button>
          
          <button
            type="button"
            onClick={() => setRole('venue')}
            className={`py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              role === 'venue' 
                ? 'bg-white text-indigo-700 shadow-xs' 
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50/50'
            }`}
          >
            <Building size={16} />
            <span>Venue / Event</span>
          </button>
        </div>

        {error && (
          <div className="bg-amber-50 text-amber-800 p-3.5 rounded-xl text-sm font-semibold flex items-start gap-2 border border-amber-100">
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-600" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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
                placeholder="booking@echowaveband.com or venue@barby.co.il"
                id="login-email-input"
              />
            </div>
            <p className="text-xs text-gray-400 font-medium">
              * Note: Enter any email. Custom logins automatically register!
            </p>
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
                id="login-password-input"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all cursor-pointer mt-2 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
            id="login-submit-btn"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <span>{t.loginBtn}</span>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-gray-100 pt-6 text-center text-sm">
          <span className="text-gray-500">{t.noAccount} </span>
          <button
            onClick={() => setView('register')}
            className="font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer hover:underline"
            id="login-to-register-btn"
          >
            {t.signUpNow}
          </button>
        </div>
      </div>
    </div>
  );
};
