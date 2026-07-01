# UI/UX & Design Guidelines - GigLink

This document contains visual standards, styling variables, typography weights, layout boundaries, and design policies for the GigLink interface.

---

## 🎨 Visual Identity & Color Tokens

GigLink features a **Modern Dark Cyber** theme combined with a **Clean Light Slate** theme, prioritizing high visual contrast, crisp borders, and smooth glowing accents.

### Color Palette Reference

| Color Name | Hex Token | Tailwind Class | Usage Scenario |
| :--- | :--- | :--- | :--- |
| **Cosmic Deep** | `#090d16` | `bg-slate-950` | Primary app background |
| **Cosmic Card** | `#131b2e` | `bg-slate-900` | Profile cards, containers, map side panels |
| **Electric Indigo** | `#4f46e5` | `text-indigo-600` | Primary call-to-action triggers |
| **Teal Glow** | `#0d9488` | `text-teal-600` | Sound active indicator, success badges |
| **Sunset Amber** | `#d97706` | `text-amber-600` | Staging indicators, pending warnings |
| **Crimson Coral** | `#e11d48` | `text-rose-600` | Rejections, error states, delete tags |
| **Muted Slate** | `#64748b` | `text-slate-500` | Subtitles, label descriptors, borders |

---

## ✍️ Typography Guidelines

*   **Primary Font:** **Inter** (sans-serif) for high legibility, clean spacing, and structural reading.
*   **Display Font:** **Space Grotesk** (sans-serif) for high-impact titles, navigation links, and primary statistics.
*   **Mono Font:** **JetBrains Mono** (monospace) for prices, duration feeds, and system specs.

### Hierarchy Matrix

| Element Tag | Font Family | Size Tailwind | Weight | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Page Title (H1)** | Space Grotesk | `text-3xl lg:text-4xl` | Bold (`font-bold`) | Page entry points, profiles |
| **Section Title (H2)**| Space Grotesk | `text-xl lg:text-2xl` | Semibold (`font-semibold`) | Category splits, spec boxes |
| **Card Header (H3)** | Inter | `text-lg` | Semibold (`font-semibold`) | Search cards, mini listings |
| **Body Paragraph** | Inter | `text-sm sm:text-base` | Regular (`font-normal`) | Descriptions, general bios |
| **Caption & Labels** | JetBrains Mono| `text-xs` | Medium (`font-medium`) | Stat counts, dates, badges |

---

## 📏 Spacing & Structure

*   Use structural grids based on multiple of **4px (Tailwind standard scale)**.
*   **Page Margin Grid:** Use `px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto` to center primary frames.
*   **Card Padding:** `p-5 sm:p-6` is the mandatory standard to ensure elements "breathe" with sufficient negative space.
*   **Section Gaps:** Use `space-y-6 sm:space-y-8` to layout independent semantic nodes.

---

## 🗺️ Bilingual RTL & LTR Adaptability

GigLink fully supports English (LTR) and Hebrew (RTL). All layout files must follow structural guidelines to ensure clean rendering on language toggle.

1.  **No Fixed Margins or Paddings:** Never use `ml-4` or `pr-6`. Instead, use physical logic equivalents:
    *   *Instead of `ml-4`* ──► Use `ms-4` (Margin Start).
    *   *Instead of `pr-6`* ──► Use `pe-6` (Padding End).
2.  **No Fixed Borders:**
    *   *Instead of `border-l`* ──► Use `border-s` (Border Start).
3.  **Flex Alignments:** Avoid absolute text alignments where possible. Use `text-start` and `text-end` instead of `text-left` and `text-right`.
4.  **Direction Prop:** Wrap the main app structure in an element containing the dynamic `dir={language === "he" ? "rtl" : "ltr"}` property.

---

## 🧩 Key Component Specifications

### 1. Primary Buttons
*   *Default Style:* `rounded-xl px-5 py-2.5 font-medium transition-all duration-200 transform active:scale-95 text-center`
*   *Indigo Accent:* `bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20`
*   *Muted Glass:* `bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700`

### 2. Form Inputs
*   *Style:* `w-full px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-white text-sm outline-none`
*   *Labels:* Always match the input with a detailed top label using `block text-xs font-semibold text-slate-400 mb-1.5`.

### 3. Custom Music Player Container
*   *Background:* `bg-slate-900 border border-slate-800/80 rounded-2xl p-4 sm:p-5 shadow-inner`
*   *Active state:* Accentuate the streaming track with a subtle glowing indigo left-border (`border-s-2 border-indigo-500`).
*   *Animations:* Use smooth pulse loops on playing tags (`animate-pulse`).
