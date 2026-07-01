# Coding & Engineering Guidelines - GigLink

This document defines the code patterns, modular naming guidelines, TypeScript strictness criteria, and validation standards to be followed by developers and AI agents working on GigLink.

---

## 📂 Code Organization & Naming Rules

### 1. Naming Conventions
*   **Components:** Always use PascalCase (e.g., `Navbar.tsx`, `SearchView.tsx`).
*   **Helpers, Hooks, and Utility Files:** Always use camelCase (e.g., `useTranslation.ts`, `translations.ts`).
*   **Variables, Functions, and State Objects:** Always use camelCase (e.g., `currentProfile`, `handleInquirySubmit`).
*   **Enums & TypeScript Types:** Always use PascalCase (e.g., `UserRole`, `ArtistProfile`).

### 2. Component Structures
*   Each major visual page/view must reside in its own dedicated component file inside `/src/components/` rather than bundling multiple screens into `App.tsx`.
*   All component files **must** follow a uniform template:
    1.  Imports (React, External libraries, Icons, Context).
    2.  TypeScript interfaces/types specific to this file (or imported from `types.ts`).
    3.  Main React function component declaration.
    4.  Localized helpers or static variables.
    5.  Default export statement.

---

## ⚛️ React & State Standards

### 1. Hook Dependency Safety
*   **No Infinite Re-renders:** To prevent infinite loading cycles, never include dynamic objects, functions, or arrays directly inside `useEffect` dependency arrays unless they are stabilized outside the component or heavily memoized.
*   **Prefer Primitives:** Use primitive states (strings, numbers, booleans) as dependencies:
    ```typescript
    // ❌ BAD: Re-renders on every render because artists object reference changes
    useEffect(() => {
      fetchExtraDetails();
    }, [artists]);

    // ✅ GOOD: Only updates when specific primitive identifier modifications happen
    const artistId = activeArtist?.id;
    useEffect(() => {
      if (artistId) fetchExtraDetails(artistId);
    }, [artistId]);
    ```

### 2. Form Validations
*   Every form submission must be guarded by a robust validation check that logs detailed feedback and prevents invalid backend requests:
    ```typescript
    const validateProfile = (data: Partial<ArtistProfile>): string | null => {
      if (!data.name || data.name.trim().length < 2) {
        return "Name must be at least 2 characters long.";
      }
      if (!data.city) {
        return "Please specify a location.";
      }
      if (data.minBudget !== undefined && data.maxBudget !== undefined) {
        if (data.minBudget > data.maxBudget) {
          return "Minimum fee cannot be larger than the maximum fee.";
        }
      }
      return null;
    };
    ```

---

## 🪵 Error Handling & Logger Guidelines

1.  **Do Not Swallow Errors:** Never use silent `catch` statements. Always catch errors, log them using systematic logs, and inform the user via toast/banner indicators.
2.  **Explicit Type Guards:** Always catch error parameter types correctly:
    ```typescript
    try {
      await saveProfile(profileData);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred.";
      console.error("[PROFILE_SAVE_FAILURE]:", err);
      setErrorState(errorMessage);
    }
    ```

---

## 🚀 Performance & Memory Management

*   **Audio Player Ref Isolation:** Keep HTML5 Audio elements isolated inside React reference states (`useRef`) to avoid spawning multiple competing audio streams during state updates. Always clean up listeners on component unmount:
    ```typescript
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      };
    }, []);
    ```
*   **Image Lazy Loading:** Add `loading="lazy"` and `referrerPolicy="no-referrer"` properties to all catalog images and maps avatars.
