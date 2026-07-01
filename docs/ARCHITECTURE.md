# Architecture & Data Flow - GigLink

This document describes the architectural layers, state structures, dynamic data flows, and routing systems powering the GigLink platform.

---

## 🏛️ Application Layers

GigLink follows a decoupled, modular multi-layer design to ensure scalability, ease of testing, and isolation of design components from database systems:

```text
┌─────────────────────────────────────────────────────────────┐
│                       Presentation Layer                    │
│      - App.tsx (Root Layout, Language/Theme wrapper)        │
│      - Views (Home, Search, Profile, Edit, Inquiries)       │
│      - Reusable UI Components (Custom Player, Grid Cards)   │
└──────────────────────────────┬──────────────────────────────┘
                               │ (UI State & User Interactions)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    State & Context Layer                    │
│      - AppContext.tsx (Language, Auth Simulation, Data)     │
│      - Custom Hooks (useTranslation, useSearch)             │
└──────────────────────────────┬──────────────────────────────┘
                               │ (Dynamic Query & State Dispatch)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                        Data Access Layer                    │
│      - mockData.ts (Local memory-cached sandbox data)       │
│      - Firebase SDK Layer (Auth, Firestore, Storage)        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Core Data & Information Flows

### 1. Authentication & Role Simulation Flow (MVP Phase)
1.  **State Initialization:** On mount, `AppContext` reads the browser storage or active session for user configuration.
2.  **Simulation Trigger:** Inside the navigation bar, the user clicks the "Role Selector" dropdown (Artist, Venue, or Guest).
3.  **Context Dispatch:** `AppContext` updates the `userRole` property and toggles profile-specific viewing filters.
4.  **UI Refresh:** Active components render customized contextual actions (e.g., if active role is "Artist", the navigation bar displays "My EPK", "Inquiries Received", and "Edit Profile").

### 2. Firestore Sync & Data Flow (Target Production Phase)
```text
[User Edits Profile] ──► [Local Form State] ──► [Firestore SDK SetDoc]
                                                      │
                                                      ▼
[Updated Profile] ◄── [Firestore OnSnapshot] ◄── [Firestore Collection]
```
1.  **Direct Write:** User fills out the profile form. On click, the database hook sends an authenticated `setDoc` or `addDoc` payload.
2.  **Security Filtering:** Firestore Server evaluates the incoming payload against security rules (ensuring matching user IDs).
3.  **Real-Time Sync:** Once verified, Firestore pushes updates to the active `onSnapshot` listener running inside the directory and profile views.

### 3. Unified Audio Player Stream Flow
1.  **Audio Activation:** The user clicks a track in an artist’s EPK audio list.
2.  **Ref Update:** The custom audio player captures the track URL, sets the HTML5 `Audio()` source reference, and triggers `.play()`.
3.  **Progress Tracking:** Periodic interval listeners capture the `.currentTime` and update the local visual progress state.
4.  **Isolation:** The player remains confined within the view context, allowing users to scroll, view, or review technical spec rider metrics without audio interruptions.

---

## 📂 Component Hierarchy

The root design hierarchy is flat, preventing excessive nesting:

*   `App.tsx` (Root router, layout grid, language provider)
    *   `Navbar.tsx` (Header menu, responsive mobile drawer, language switcher, role dropdown)
    *   `HomeView.tsx` (Hero landing, local statistics counters, feature list)
    *   `SearchView.tsx` (Interactive filter panel, list of artist cards, custom map canvas)
    *   `ProfileView.tsx` (EPK cover, visual audio player, embedded YouTube media, technical specifications grid)
        *   `BookingForm` (Sidebar booking submission trigger)
    *   `ProfileEditView.tsx` (Dynamic form fields, preset-fill triggers, local storage sync hooks)
    *   `InquiriesView.tsx` (Filtered grid displaying inbox/outbox, status update controllers)

---

## 🗺️ Routing & Navigation Model

*   **SPA Engine:** Dynamic state-based route switching (no external heavy routers required for the MVP). Route state is managed inside `App.tsx` and distributed via global state.
*   **Benefits:** Instantaneous views loading, smooth animations, zero layout flickering during switching, and unified bilingual routing support.

---

## 💾 State Management Strategy

*   **Primary Engine:** React Context API (`/src/context/AppContext.tsx`).
*   **Context Scope:**
    *   `language`: "en" or "he" (driving layout orientation `dir="ltr"` or `dir="rtl"`).
    *   `currentRole`: "artist", "venue", or "guest".
    *   `currentUserProfile`: The active profile entity editing or managing EPK feeds.
    *   `artists`: Live list of all artist profiles (searchable and modifiable by edits).
    *   `inquiries`: Master database tracking booking requests and statuses.
*   **State Updates:** Handled by standard React state setters wrapped in cohesive actions (e.g., `updateProfile`, `addInquiry`, `updateInquiryStatus`).
