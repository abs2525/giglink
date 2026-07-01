# MVP Scope - GigLink

This document defines the absolute functional boundaries of the GigLink Minimum Viable Product (MVP). To ensure rapid development and high visual polish, all features must trace back directly to these definitions.

---

## 🌟 Core MVP Feature List

The MVP is organized into five functional pillars:

### 1. Landing & Onboarding (HomeView)
*   **Hero Section:** A visually striking introduction that highlights the platform’s dual-sided value proposition (Artists and Venues) with an intuitive primary action button to "Find Talent" or "Build Your EPK".
*   **Bilingual Localization:** Dynamic, instant toggle between English (LTR) and Hebrew (RTL), modifying layouts, text direction, and alignments.
*   **Platform Statistics:** Visually rich counters showing total active artists, venues connected, and completed bookings (populated by dynamic state or mock-fallback).
*   **Role Selection Onboarding:** A simple, high-polish dialog or flow allowing users to pick their active profile view (Artist, Venue, or Guest) to customize application behaviors in the session.

### 2. Live Electronic Press Kit Builder (ProfileEditView)
*   **Profile Form Fields:** A comprehensive, single-screen profile configuration system including:
    *   *Basic Info:* Stage Name, Main Genre, Location (City), Budget Range (Minimum to Maximum fee).
    *   *Media links:* Soundcloud, YouTube, and Spotify URL fields.
    *   *Technical Stage Rider:* Space to declare physical footprint requirements (e.g., Solo acoustic, 4-piece band, 8-piece big band) and gear flags (e.g., Has Own PA Sound System, Has Stage Lighting, Requires Stage Monitors).
    *   *Bio & Contact:* Short, engaging descriptive paragraph and direct email contact.
*   **Preset-Fill Helper:** A highly practical tool allowing users to inject high-quality preset demo data (e.g., "Rock Band", "Jazz Trio", "Acoustic Soloist") instantly to experience the system's full visual capability without typing.

### 3. High-Fidelity EPK Viewer (ProfileView)
*   **Dynamic Visual Hero:** Immersive profile banner, high-contrast profile picture, and descriptive badges.
*   **Integrated Music Player:** A fully functional, custom-styled audio player designed to run raw audio feeds or stream music feeds smoothly, complete with progress bar, duration counters, track selector, and play/pause micro-animations.
*   **Video Showcase:** High-contrast embedded frame displaying YouTube content or styled fallback previews.
*   **Technical Specifications Grid:** Clean, structured cards highlighting staging footprints, physical rider specifications, and gear capabilities.
*   **Bilingual Form Booking Trigger:** A sidebar or call-to-action panel hosting the Standard Booking Inquiry Form.

### 4. High-Precision Search Directory (SearchView)
*   **Interactive List-Map Grid:** A split-screen layout with an interactive search console on one side and a stylized geographic location board on the other.
*   **Comprehensive Search Filters:**
    *   *Search Bar:* Dynamic, live search targeting artist name, city, or bio keywords.
    *   *Genre Filter:* Multi-select or dropdown containing core genres (Rock, Jazz, Pop, Electronic, Acoustic, Metal, Hip-hop).
    *   *Budget Range:* Slider control matching the artist's min/max booking fee.
    *   *Physical Footprint:* Dropdown filter to find bands compatible with specific stage sizes (e.g., Small, Medium, Large stage).
    *   *Gear Requirements:* Checkboxes to filter artists that provide their own PA systems or lighting.
*   **Interactive Pin Selector:** High-contrast map markers that, when selected, center the artist cards and offer direct links to load their full EPK.

### 5. Standardized Booking Inquiry System (InquiriesView)
*   **Structured Inquiry Form:**
    *   *Event Parameters:* Event Name, Date, Event Type (e.g., Pub Gig, Wedding, Private Party, Festival), Proposed Venue Name, Proposed Budget, and Custom Message.
*   **Inquiry Status Board:** A robust dashboard for logged-in or simulated users to review sent and received booking inquiries.
*   **Inquiry Actions:** Status badges (Pending, Accepted, Declined) with quick-action buttons to change statuses and simulate real-time notification loops.

---

## 🚫 Explicitly Out of Scope for MVP
These features are strictly **FORBIDDEN** from being implemented in the current development cycle:
1.  **Payment Gateway Integration:** No actual Stripe, PayPal, or currency processing. All bookings are non-financial, informational agreements.
2.  **Live Calendar Synchronization:** No direct Google Calendar or external calendar integration. Date inputs are single-field datepickers.
3.  **Real-time WebSocket Chat:** Standard messages are sent as flat fields inside the Booking Inquiry. There is no instant, conversational chat module.
4.  **Automatic Video Auditing:** No automated YouTube API audits or metric validations. Links are embedded raw or styled.
5.  **Multi-image Media Gallery Uploader:** No heavy file-system galleries. Single high-quality profile picture and banner assets are configured via image generators or URL fields.
