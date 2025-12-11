# decision Log

## [DEC-001] Decoupled Frontend Architecture
**Date**: 2025-12-11
**Context**: The backend (FastAPI/Neo4j) is complex and risking "main branch" stability.
**Decision**: Create `AEON_Front_End_CDT` as a completely standalone Next.js application.
**Rationale**:
*   Allows UI team to iterate faster (10x velocity).
*   Prevents accidental corruption of backend data.
*   Enables offline development via Mock Services.

## [DEC-002] Mock-First Psychometrics
**Date**: 2025-12-11
**Context**: We need to visualize "Dissonance" and "Energy" but the backend APIs are not easily reachable locally for all devs.
**Decision**: Implement `services/mockApi.ts` as the primary dev data source.
**Rationale**:
*   Immediate feedback loop.
*   Ability to simulate "Impossible" scenarios (e.g. 10,000% friction) to test UI resilience.

## [DEC-003] Experimentation via Route Variants
**Date**: 2025-12-11
**Context**: User wants to compare multiple layouts/ideas without "breaking" the main site.
**Decision**: Use `app/experiments/` routes for R&D work.
**Rationale**:
*   Keeps `app/page.tsx` (Production) clean.
*   Allows stakeholders to view `layout-A` vs `layout-B` via simple URL sharing.

## [DEC-004] Technology Stack
**Date**: 2025-12-11
**Decision**: Next.js + Tailwind + Three.js
**Rationale**:
*   Standard industry stack for high-performance React apps.
*   Three.js is the gold standard for WebGL/3D on the web.
