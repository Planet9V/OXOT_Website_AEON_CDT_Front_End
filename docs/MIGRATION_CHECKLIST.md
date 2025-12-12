# Migration Checklist

**Goal**: Transfer branding and branding assets from `AEON-Cyber-Landing-Page-2--best-from-stiwch` to `AEON_Front_End_CDT` to ensure consistent Look & Feel.

## 1. Global Styles
*   [x] **Action**: Copy the contents of the main CSS.
*   **Source**: `../AEON-Cyber-Landing-Page-2--best-from-stiwch/background/app/globals.css`
*   **Destination**: `app/globals.css`
*   **Status**: **COPIED**.

## 2. Branding Assets (Images/Icons)
*   [ ] **Action**: Copy logo and favicon files.
*   **Source**: *MISSING* in source repo.
*   **Destination**: `public/`
*   **Status**: **PENDING USER ACTION**. Please place `logo.png` in `AEON_Front_End_CDT/public/`.

## 3. Tailwind Configuration
*   [x] **Action**: Manually port color tokens.
*   **Source**: `tailwind.config`
*   **Status**: **COPIED**.

## 4. Components (Selector)
*   [ ] **Action**: Port the Header/Nav for consistency.
*   **Source**: `../AEON-Cyber-Landing-Page-2--best-from-stiwch/components/Header.tsx` (Example name)
*   **Destination**: `components/ui/Header.tsx`
*   **Note**: You may need to replace `<a href>` with Next.js `<Link>`.

## 5. API Documentation
*   [x] **Action**: Copy the reference guide for devs.
*   **Destination**: `docs/BACKEND_KNOWLEDGE.md`
*   **Status**: **COPIED** (Renamed from Psychometrics Guide).
