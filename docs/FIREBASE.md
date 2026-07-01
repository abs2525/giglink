# Firebase Setup & Security - GigLink

This document describes the configurations, environmental requirements, and security rules deployed to our Firebase backend environment.

---

## 🔒 Firebase Authentication

*   **Sign-in Providers:**
    *   **Email & Password:** Standard authentication format for artists and venue owners. Requires password complexity (minimum 8 characters, with letters and numbers).
    *   **Google OAuth (Future):** Simplified login flow for venue managers and quick-onboarding bands.
*   **User Roles & Custom Claims:**
    *   Dynamic claims are written using a Cloud Function or recorded in standard user document fields:
        *   `role: "artist"` ──► Authorized to modify their own `artists/{userId}` doc.
        *   `role: "venue"` ──► Authorized to create `inquiries` and read custom contact profiles.

---

## 🔥 Firestore Security Rules (`firestore.rules`)

These rules ensure absolute containment and prevent data exposure or cross-editing.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper check: Is the user authenticated?
    function isAuthenticated() {
      return request.auth != null;
    }
    
    // Helper check: Does the user own this document?
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    // Artist collection security rules
    match /artists/{artistId} {
      // Anyone can read profiles to browse and search talent
      allow read: if true;
      
      // Only the authenticated profile owner can write or update their EPK
      allow create, update: if isOwner(artistId);
      
      // Deletions are forbidden or reserved for administrators
      allow delete: if false;
    }

    // Booking inquiries security rules
    match /inquiries/{inquiryId} {
      // Anyone is authorized to send a structured inquiry
      allow create: if true;
      
      // Inquiries can be read if the user is the sender or the recipient artist
      allow read: if isAuthenticated() && (
        request.auth.uid == resource.data.senderId || 
        request.auth.uid == resource.data.artistId
      );
      
      // Only the recipient artist can change the booking status (Accepted / Declined)
      allow update: if isAuthenticated() && 
        request.auth.uid == resource.data.artistId &&
        request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status']);
        
      allow delete: if false;
    }
  }
}
```

---

## 📁 Storage Security Rules (`storage.rules`)

Controls high-resolution band banners, profile pictures, and PDF Technical Stage Riders.

```javascript
rules_version = '2';
service firebase.storage {
  match /b/ {bucket}/o {
    
    // Verify file is an image and under 5MB
    function isValidImage() {
      return request.resource.contentType.matches('image/.*') &&
             request.resource.size < 5 * 1024 * 1024;
    }

    // Verify file is a PDF and under 10MB
    function isValidPDF() {
      return request.resource.contentType == 'application/pdf' &&
             request.resource.size < 10 * 1024 * 1024;
    }

    match /users/{userId}/{allPaths=**} {
      // Anyone can read public assets
      allow read: if true;
      
      // Only the matching user can write files
      allow write: if request.auth != null && 
                      request.auth.uid == userId && 
                      (isValidImage() || isValidPDF());
    }
  }
}
```

---

## ⚙️ Environment Configurations

All environment variables must be declared in `.env.example` and injected into the client-side bundle via the Vite bundler (prefixed with `VITE_`):

```env
# Firebase Client SDK Credentials
VITE_FIREBASE_API_KEY=your-api-key-here
VITE_FIREBASE_AUTH_DOMAIN=giglink-prod.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=giglink-prod
VITE_FIREBASE_STORAGE_BUCKET=giglink-prod.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234:web:abcd
```
