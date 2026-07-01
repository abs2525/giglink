# Roadmap - GigLink

This roadmap tracks the development progress of the GigLink live music connection platform. Each feature lists its development priority, functional description, and current status.

---

## 🚦 Phase Summary Tracker

| Feature Pillar | Target Release | Status | Owner |
| :--- | :--- | :--- | :--- |
| **System Architecture & Setup** | v0.1.0 | 🟢 Completed | Lead Architect |
| **Bilingual Foundations (EN/HE)**| v0.2.0 | 🟢 Completed | Frontend Lead |
| **Interactive Marketing Home** | v0.3.0 | 🟢 Completed | Frontend Lead |
| **State Engine & Context Integration**| v0.4.0 | 🟢 Completed | State Specialist |
| **Interactive Search & Map Grid**| v0.5.0 | 🟡 In Progress | Frontend Lead |
| **Dynamic EPK Builder & Presets** | v0.6.0 | 🟡 In Progress | UX/UI Engineer |
| **High-Fidelity EPK Profile & Player**| v0.7.0 | 🔵 Next | Audio Engineer |
| **Booking Inquiry Dashboard** | v0.8.0 | 🔵 Next | Fullstack Eng. |
| **Firebase Live Integration** | v1.0.0 | 🟣 Future | Cloud Architect|

---

## 🟢 Completed (Done)

### 1. System Foundations & Setup (v0.1.0)
*   **Initial Setup:** Integrated Vite, React 19, Tailwind CSS v4, and standard TypeScript config.
*   **Directory Scaffolding:** Configured the `/src/components`, `/src/context`, and `/docs` architectures.
*   **Core Configuration:** Set metadata settings, title tags, and localized viewport boundaries in `index.html` and `metadata.json`.

### 2. Multi-lingual Foundation (v0.2.0)
*   **RTL Core Layout:** Configured App root element to dynamically toggle `dir="rtl"` or `dir="ltr"` based on selected locale.
*   **Translation Engine:** Wrote `/src/translations.ts` containing key-value pairings for EN and HE languages.
*   **Bilingual Header:** Crafted the custom navigation header `Navbar.tsx` supporting language toggles, role selectors, and mobile menu frames.

### 3. Core Context & Mock Sandbox (v0.4.0)
*   **Static Data Layer:** Built `/src/mockData.ts` with diverse artist and venue entities, pre-populated with realistic Israeli locations, budgets, bio descriptions, and rider specifications.
*   **Global Context (`AppContext.tsx`):** Implemented client-side global state for the active language, user role simulation, inquiry list, and updated artist lists.

---

## 🟡 In Progress (Actively Working)

### 1. High-Precision Directory Search (v0.5.0)
*   **Dynamic Layout:** Split-screen layout displaying artist directory on the left and visual map cards on the right.
*   **Complex Filters:** Hooking up real-time search strings, genre filters, dual-range budget sliders, stage dimension checks, and PA system gear flags.
*   **Geo-Location Pin Board:** Building the interactive mock maps grid. Selecting a location marker instantly centers the viewport on the selected band and updates visual filters.

### 2. Interactive EPK Creator (v0.6.0)
*   **Validation Forms:** Designing complete inputs for basic info, YouTube embeds, and technical rider gear checklists.
*   **Instant Preset Generator:** Integrating a one-click loader to auto-fill the form with templates for Rock, Jazz, or Acoustic configurations to test layout robustness.

---

## 🔵 Next (Immediate Queue)

### 1. High-Fidelity EPK Profile & Music Player (v0.7.0)
*   **Audio Engine:** Creating a custom HTML5 audio player integrated with Soundcloud streams or mock assets. Includes track skips, duration counts, volume handles, and clean, high-contrast visualizer bars.
*   **Technical Spec Sheet:** Visualizing stage riders using descriptive SVG icons, spacing grids, and gear checklist statuses.
*   **Embedded Media:** Adding custom-styled responsive video container frameworks for streaming links.

### 2. Booking Inquiry Dashboard (v0.8.0)
*   **Standard Booking Form:** Integrating a modal overlay or page sidebar in `ProfileView` that maps essential booking variables (Event Name, Venue, Date, Budget, and Stage Dimensions).
*   **Manager Dashboard (`InquiriesView`):** Designing lists of incoming and outgoing inquiries, complete with dynamic status updates ("Pending", "Approved", "Declined") and interactive response workflows.

---

## 🟣 Future (Planned Post-MVP)

### 1. Production Firebase Core (v1.0.0)
*   **Firebase Authentication:** Migrating simulated roles to secure Firebase Auth.
*   **Live Firestore Syncing:** Swapping localized Context memory with real-time Firestore database queries.
*   **Rules & Security Hardening:** Implementing tight security guidelines to prevent unauthorized profile modifications.

---

## 🔴 Blocked (No Blockers Currently)
*   *None.* The workspace is fully provisioned, linter is passing, and the build system is functioning normally.
