# Contributing Guide

Welcome to the AEON 3D Frontend project! This guide will help you get started quickly.

## Quick Start (Docker - Recommended)
**Requirement**: Docker Desktop or Docker Engine. No local Node.js required.

1.  **Run the Start Script**:
    ```bash
    ./Start_Docker_Dev.sh
    ```
2.  **Open the App**:
    *   [http://localhost:3000](http://localhost:3000)

Your code changes in the `src/` folder will **hot-reload** automatically inside the container.

## Quick Start (Local Node.js)
If you prefer running without Docker:

1.  **Install Node.js** (v18+ recommended).
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000).

## The Workflow

### 1. Working with Psychometrics
You don't need a backend! We use a **Mock Simulator**.
*   Go to [http://localhost:3000/psychometrics](http://localhost:3000/psychometrics) to see the live data stream.
*   Edit `services/mockApi.ts` to change the "Physics" or generate specific edge cases (e.g., return a "NaN" to test error handling).

### 2. Creating an Experiment / Layout Variant
We avoid breaking the main branch by creating **Variants**.
If you have a new idea for the dashboard layout:

1.  Create a new folder in `app/experiments/`:
    *   `app/experiments/layout-force-graph/page.tsx`
    *   `app/experiments/layout-grid-view/page.tsx`
2.  Build your idea there.
3.  Compare them side-by-side.
4.  Once 'approved', we promote the best one to the main `app/page.tsx`.

## Coding Standards
*   **TypeScript**: strictly typed. Avoid `any`.
*   **Tailwind**: Use utility classes. Avoid `.css` files unless for global animations.
*   **Components**: Keep them small. Put 3D logic in `components/visualization`.

## Deployment
*   Currently configured for Vercel or Docker containerization.
*   Run `npm run build` locally to verify production readiness.
