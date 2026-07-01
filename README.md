# GigLink - Live Artist & Venue Connection Platform

GigLink is a premium, responsive full-stack platform that directly connects bands and solo artists with live venues and event organizers. By offering a streamlined Electronic Press Kit (EPK) builder and direct, structured search filters, GigLink bypasses expensive middlemen, booking brokers, and hidden commission structures.

---

## 🚀 Project Vision

Our vision is to empower local independent music scenes worldwide by providing free, state-of-the-art digital tools. GigLink makes finding, reviewing, and hiring live entertainment as transparent, fast, and secure as booking a vacation home.

### Target Users
*   **Artists & Bands:** Musicians who require a modern, unified, professional web representation (EPK) featuring audio, live show videos, pricing parameters, location limits, and detailed technical stage riders.
*   **Venues & Event Organizers:** Bar owners, wedding planners, festival directors, and private hosts who need to discover talent, check physical staging compatibility, review raw audio feeds, and send instant, standardized booking inquiries.
*   **Administrators (Future Phase):** Compliance, dispute resolution, and premium service management.

---

## 🛠️ Technologies & Stack

*   **Frontend SPA:** React 19 with TypeScript, Vite 6, and ESNext compilation.
*   **Layout & Animation:** Tailwind CSS v4, Motion (formerly framer-motion) via `motion/react`, and Lucide React icons.
*   **State & Navigation:** React Context API for localized state, language routing, and unified memory cache.
*   **Database & Cloud Security (Target):** Firebase Firestore with multi-role rules.
*   **Identity Management (Target):** Firebase Authentication (Email/Password & Social OAuth).
*   **Asset Storage (Target):** Firebase Cloud Storage (PDF riders, logo vectors, and high-res cover photos).

---

## 📂 Repository Folder Structure

```text
/
├── .env.example              # Template for server & client environment variables
├── .gitignore                # System and output build filters
├── index.html                # Main SPA entry page
├── metadata.json             # AI Studio Applet settings & permissions
├── package.json              # Client/Server dependencies and lifecycle scripts
├── tsconfig.json             # TypeScript structural configurations
├── vite.config.ts            # Vite compile and local development rules
├── docs/                     # Permanent Repository Documentation (Source of Truth)
│   ├── PROJECT_OVERVIEW.md   # Product scope, vision, and long-term ecosystem
│   ├── MVP_SCOPE.md          # Feature set, boundaries, and explicit limitations
│   ├── ROADMAP.md            # Live progress tracker: completed, in-progress, future
│   ├── ARCHITECTURE.md       # Layered data flows, routing models, and structures
│   ├── DATABASE.md           # Schema definitions, relationship mapping, and indexes
│   ├── FIREBASE.md           # Firestore rules, storage, and authentication parameters
│   ├── UI_GUIDELINES.md      # Semantic color palette, responsive bounds, and spacing
│   ├── CODING_GUIDELINES.md  # Standard React patterns, naming conventions, and validation
│   ├── DECISIONS_LOG.md      # Immutable historical ledger of key technical decisions
│   └── CHANGELOG.md          # Historical list of code changes and version updates
└── src/                      # Application Source Files
    ├── App.tsx               # Main component routing and entry layout
    ├── main.tsx              # React client mount loader
    ├── index.css             # Unified global CSS with Tailwind v4 directives
    ├── types.ts              # Absolute source of truth for global TypeScript types
    ├── translations.ts       # Multilingual translation dictionary (EN/HE)
    ├── mockData.ts           # Prepopulated offline sandbox dataset
    ├── context/
    │   └── AppContext.tsx    # Global React Context provider & auth emulation
    └── components/
        ├── Navbar.tsx        # Responsive bilingual header
        ├── HomeView.tsx      # Main marketing, statistics, and onboarding landing page
        ├── SearchView.tsx    # Multi-filter artist directory and geo-locator
        ├── ProfileView.tsx   # Interactive EPK, custom audio player, and booking form
        ├── ProfileEditView.tsx # Dynamic form with preset-fill helpers
        └── InquiriesView.tsx # Managed list of incoming venue gig proposals
```

---

## 🤖 AI Development Workflow Rules

> [!CRITICAL]
> **This workspace is highly documented. All AI assistants MUST follow this workflow before writing a single line of code.**

### 1. Pre-Implementation Checklist (Before Changing Code)
1.  **Read this `README.md` entirely** to verify current system alignment.
2.  **Scan the `docs/` directory** to understand the architecture, coding standards, and visual identity.
3.  **Check `docs/DECISIONS_LOG.md`** to verify that your planned changes do not conflict with previous structural decisions.
4.  **Review `docs/DATABASE.md` and `docs/FIREBASE.md`** before changing any data structure or data interaction.
5.  **Examine `docs/ROADMAP.md`** to ensure you are executing the prioritized task scope.

### 2. Post-Implementation Checklist (After Changing Code)
1.  Run `npm run lint` and `npm run build` to verify that there are no compilation errors.
2.  Determine whether your changes affect the database structure, UI flow, roadmap, or dependencies.
3.  **Update the documentation immediately** by appending or modifying the relevant files under `docs/`. Never let code outpace documentation.
    *   *If DB schema changed* → Update `DATABASE.md` and `DECISIONS_LOG.md`.
    *   *If visual interface changed* → Update `UI_GUIDELINES.md`.
    *   *If code refactoring or new library added* → Update `CODING_GUIDELINES.md` and `CHANGELOG.md`.
    *   *If progress made* → Update `ROADMAP.md`.

---

## 📌 Document Synchronization Matrix

| Development Action | Documentation Files to Update | Action Required |
| :--- | :--- | :--- |
| Implementing a feature | `docs/ROADMAP.md`, `docs/CHANGELOG.md` | Mark feature as complete; add a version entry. |
| DB change / schema adjustment | `docs/DATABASE.md`, `docs/DECISIONS_LOG.md` | Document fields, types, indexes, and write a decision log entry. |
| Firebase rules / storage edits | `docs/FIREBASE.md`, `docs/CHANGELOG.md` | Log security rules and deployment settings. |
| Architecture / state refactor | `docs/ARCHITECTURE.md`, `docs/DECISIONS_LOG.md` | Redraw layer model; explain alternatives in log. |
| Styling, theme, or token update | `docs/UI_GUIDELINES.md` | Log new color variables or responsive rules. |
| Adjusting code standards | `docs/CODING_GUIDELINES.md` | Explain the new standard and sample codes. |

---

## ⚠️ Architectural Constraints & Integrity

*   **No Silent Overwrites:** If a requested feature directly conflicts with past decisions recorded in `docs/DECISIONS_LOG.md`, the AI **must** alert the user, describe the conflict, and outline a resolution before writing code.
*   **No Mock Infrastructure Larping:** Do not add fake logs, server uptime tickers, simulated container telemetry, or artificial status indicators to the margins.
*   **Strict Scope Discipline:** Avoid over-engineering. Do not add unrequested pages, sidebars, features, or complex AI-matching widgets until explicitly prioritized in `docs/ROADMAP.md`.
