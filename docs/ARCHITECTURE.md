# Architecture: AEON Site 3 (Decoupled Frontend)

**Version:** 1.0.0
**Status:** Active/Development

## Executive Summary
This project (`AEON_Front_End_CDT`) is a **standalone, rapid-development environment** for the AEON Cyber Digital Twin's 3D visualizations. It is decoupled from the main backend to allow for safe, fast iteration by the UI team.

## Repository Organization
The frontend exists as an isolated Git repository, separate from the main production site and the backend containers.

```mermaid
graph TD
    Root[📁 AEON Cyber Digital Twin Website]
    style Root fill:#eee,stroke:#333,stroke-dasharray: 5 5

    subgraph "Repo 1: The Main Branch (Legacy/Production)"
        Main[📦 AEON-Cyber-Landing-Page-2--best-from-stiwch]
        MainBranch[Branch: master]
    end

    subgraph "Repo 2: The Dev Branch (Enhancements)"
        Dev[📦 AEON-Cyber-Transformation-Site]
        DevBranch[Branch: master]
    end

    subgraph "Repo 3: The NEW Frontend (Site 3)"
        Frontend[📦 AEON_Front_End_CDT]
        FrontBranch[Branch: master]
        Docker[🐳 Dockefile.dev]
    end

    Root --> Main
    Root --> Dev
    Root --> Frontend

    Main -.->|No Git Link| Dev
    Dev -.->|No Git Link| Frontend
    Main -.->|No Git Link| Frontend
```

## Core Principles
1.  **Decoupled Frontend**: The UI runs independently. It does not require a local backend database or API server to start.
2.  **Mock-First Development**: All Psychometric APIs have a "Mock Service" implementation. This is the default. It generates plausible random data to allow UI stress testing.
3.  **Experimentation-Friendly**: We encourage "Variants" and "A/B Testing" layouts without overwriting the main `page.tsx`.

## Technology Stack
*   **Framework**: Next.js 14+ (App Router)
*   **Language**: TypeScript (Strict Mode)
*   **Styling**: TailwindCSS
*   **3D / Visualization**: React Three Fiber (Three.js) + Framer Motion
*   **State / Logic**: React Hooks

## Directory Structure
```text
/src
  /app           # Next.js App Router (Pages & Layouts)
  /components    # React Components
    /ui          # Shared UI (Buttons, Cards)
    /visualization # 3D Scenes & Graphs
  /services      # Data Fetching Layer
    mockApi.ts   # The Simulator (Default)
    realApi.ts   # (Future) Real Backend Connector
  /lib           # Utilities & Types
    types.ts     # Shared TypeScript Interfaces
```

## Data Flow
```mermaid
graph LR
  A[User Component] --> B[PsychometricsService Interface]
  B --> C{Env Flag?}
  C -- MOCK --> D[MockService (Local Math)]
  C -- REAL --> E[RealService (Fetch /api)]
```
