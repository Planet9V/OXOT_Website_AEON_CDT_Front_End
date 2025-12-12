---
description: Workflow for implementing a new UI feature (e.g. new graph, new page)
---

# Feature Development Workflow

1.  **Read the Constitution**
    Read `CONSTITUTION.md` to ensure alignment with core values.

2.  **Define the Mock**
    // turbo
    Open `lib/types.ts` and define the data shape.
    Open `services/mockApi.ts` and implement the data generator.

3.  **Create the Experiment (Optional)**
    If unsure about the design, create `app/experiments/feature-name/page.tsx`.

4.  **Implement Components**
    Build UI in `components/ui/` or `components/visualization/`.
    Use TailwindCSS for styling.

5.  **Verify**
    Run `npm run build` to check for type errors.
    Manually verify in the browser via `npm run dev`.

6.  **Document**
    Update `docs/DECISION_LOG.md` if needed.
