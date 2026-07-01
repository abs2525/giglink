# Architecture Decisions Log - GigLink

This document acts as the permanent, immutable chronological record of major technical, architectural, and visual decisions made during the lifecycle of the GigLink project.

---

## Index of Decisions

1.  **[ADR-001] (2026-07-01):** Single-Page State Router vs. React Router DOM.
2.  **[ADR-002] (2026-07-01):** Tailored Bilingual UI (EN/HE) using Local Translation Dictionaries.
3.  **[ADR-003] (2026-07-01):** Dual-Use Application State Context with Role Switcher Emulation.

---

## 📂 Active Decisions

### [ADR-001] Single-Page State Router vs. React Router DOM

*   **Date:** 2026-07-01
*   **Decision:** Build a lightweight, state-driven custom routing system managed at the `App.tsx` container level instead of installing heavy secondary routing packages like `react-router-dom`.
*   **Reason:** Minimizes build dependencies, simplifies bilingual path coordination, integrates instantly with language RTL changes, and allows fast switching transitions without loading glitches in the sandboxed preview frame.
*   **Alternatives Considered:** `react-router-dom` v6. While robust, it introduces routing complexity within standard iframe development wrappers and requires extra configuration to sync path changes under localized parameters.
*   **Impact:**
    *   *Benefits:* Simple route management (`currentView: "home" | "search" | "profile" | "edit" | "inquiries"`), easy animation hooks using `motion/react`, and minimal compilation footprint.
    *   *Trade-offs:* No deep-linking URL routing (e.g. `giglink.com/artists/123` is not preserved in browser address path directly without window-history interception).
*   **Files Affected:**
    *   `/src/App.tsx`
    *   `/src/components/Navbar.tsx`
*   **Future Considerations:** If the platform scales to require standard public URL sharing for individual artist EPKs (e.g. `giglink.com/artist/stage-name`), we will migrate to lightweight client hash routing or standard React Router integrations.

---

### [ADR-002] Tailored Bilingual UI (EN/HE) using Local Translation Dictionaries

*   **Date:** 2026-07-01
*   **Decision:** Implement localized multi-language rendering using static key-value files (`/src/translations.ts`) and a lightweight context helper, avoiding external complex libraries like `i18next`.
*   **Reason:** Direct matching, simple type checks, zero configuration overhead, and seamless layout switching between Left-To-Right (LTR) English and Right-To-Left (RTL) Hebrew.
*   **Alternatives Considered:** `react-i18next`. Unnecessary weight and dependency overhead for an MVP that handles two primary languages with clear dictionary scopes.
*   **Impact:**
    *   *Benefits:* Instant page translation switches, full TypeScript safety for translation keys, and absolute layout integration.
    *   *Trade-offs:* Adding translation nodes requires modifying the centralized `/src/translations.ts` file.
*   **Files Affected:**
    *   `/src/translations.ts`
    *   `/src/context/AppContext.tsx`
    *   `/src/App.tsx`
*   **Future Considerations:** If translations scale to more than three languages, we will look into dynamic JSON loading or standard cloud translation storage buckets.

---

### [ADR-003] Dual-Use Application State Context with Role Switcher Emulation

*   **Date:** 2026-07-01
*   **Decision:** Implement a global `AppContext` that emulates active user authentication states and provides an instant "Role Switcher" dropdown in the navigation header.
*   **Reason:** Allows developers, design auditors, and users to test both artist workflows (editing profiles, managing inquiries) and venue flows (searching, writing booking messages) instantly without needing multiple logins or active databases.
*   **Alternatives Considered:** Hardcoded profiles or isolated builds. Makes full-system reviews extremely slow.
*   **Impact:**
    *   *Benefits:* Full interactive review of all MVP features in a single session; fast switching.
    *   *Trade-offs:* Requires clean differentiation between mock-saving in memory vs saving in real databases once Firebase is deployed.
*   **Files Affected:**
    *   `/src/context/AppContext.tsx`
    *   `/src/components/Navbar.tsx`
*   **Future Considerations:** Swapping this mock provider with an authenticated Firebase wrapper (`onAuthStateChanged`) while preserving the sandbox demonstration role selector.
