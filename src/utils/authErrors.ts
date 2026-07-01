import { Language } from '../types';

/**
 * Translates Firebase Auth error codes into clean, actionable, user-friendly messages.
 * Maps to Hebrew or English depending on active app language.
 */
export function getAuthErrorMessage(error: any, lang: Language): string {
  if (!error) return lang === 'he' ? 'אירעה שגיאה לא ידועה.' : 'An unknown error occurred.';

  const code = error.code || error.message || '';
  const hostname = typeof window !== 'undefined' ? window.location.hostname : 'your-domain.run.app';

  if (lang === 'he') {
    if (code.includes('auth/email-already-in-use')) {
      return 'כתובת האימייל הזו כבר רשומה במערכת. אם נרשמת בעבר באמצעות גוגל, אנא השתמש בכפתור "המשך עם גוגל" כדי להתחבר.';
    }
    if (code.includes('auth/unauthorized-domain')) {
      return `הדומיין הנוכחי (${hostname}) אינו מאושר בפרויקט ה-Firebase שלכם.\n\nכדי לפתור זאת:\n1. היכנסו ל-Firebase Console\n2. עברו ל-Authentication -> Settings -> Authorized domains\n3. הוסיפו את הדומיין הנוכחי: ${hostname}`;
    }
    if (code.includes('auth/popup-blocked')) {
      return 'הדפדפן חסם את החלון הקופץ של גוגל. אנא אפשרו חלונות קופצים (Popups) עבור אתר זה בדפדפן ונסו שוב.';
    }
    if (code.includes('auth/popup-closed-by-user')) {
      return 'ההתחברות בוטלה מכיוון שחלון ההתחברות של גוגל נסגר.';
    }
    if (code.includes('auth/invalid-credential') || code.includes('auth/wrong-password') || code.includes('auth/user-not-found')) {
      return 'פרטי ההתחברות אינם נכונים. אם נרשמתם בעבר באמצעות גוגל, אנא השתמשו בכפתור "המשך עם גוגל".';
    }
    if (code.includes('auth/network-request-failed')) {
      return 'שגיאת רשת. אנא בדקו את החיבור לאינטרנט ונסו שוב.';
    }
    if (code.includes('auth/operation-not-allowed')) {
      return 'ספק התחברות זה אינו מופעל בפרויקט ה-Firebase שלכם. אנא ודאו שאימות גוגל מופעל ב-Firebase Console.';
    }
    
    return error.message || 'אירעה שגיאה בתהליך האימות.';
  } else {
    // English messages
    if (code.includes('auth/email-already-in-use')) {
      return 'This email address is already in use. If you previously registered using Google, please use the "Continue with Google" button to sign in.';
    }
    if (code.includes('auth/unauthorized-domain')) {
      return `The current domain (${hostname}) is not authorized in your Firebase project.\n\nTo fix this:\n1. Go to Firebase Console\n2. Navigate to Authentication -> Settings -> Authorized domains\n3. Add the current domain: ${hostname}`;
    }
    if (code.includes('auth/popup-blocked')) {
      return 'The browser blocked the Google popup. Please allow popups for this site in your browser settings and try again.';
    }
    if (code.includes('auth/popup-closed-by-user')) {
      return 'Authentication was cancelled because the Google popup was closed.';
    }
    if (code.includes('auth/invalid-credential') || code.includes('auth/wrong-password') || code.includes('auth/user-not-found')) {
      return 'Invalid credentials. If you previously signed up with Google, please use the "Continue with Google" button.';
    }
    if (code.includes('auth/network-request-failed')) {
      return 'Network error. Please check your internet connection and try again.';
    }
    if (code.includes('auth/operation-not-allowed')) {
      return 'This sign-in provider is not enabled in your Firebase project. Please ensure Google Auth is enabled in the Firebase Console.';
    }

    return error.message || 'An error occurred during authentication.';
  }
}
