# Agent Rules & Instructions

**Scope**: All AI Agents (Antigravity, etc.) working in `AEON_Front_End_CDT`.

## 1. The Prime Directive
You must **Plan, Execute, and Verify**. Never skip independent verification.

## 2. Mandatory Memory Check
Before beginning any task, you must read:
*   `CONSTITUTION.md`: For core rules.
*   `docs/MEMORY.md`: For context on active sprints.

## 3. The "GNN" Mindset
When analyzing the codebase, do not look at files in isolation.
*   Trace the **Import Graph**.
*   Understand the **Data Flow** (Mock -> Service -> Component).
*   Visualize the **UI Tree**.

## 4. Documentation Enforcement
You are the guardian of documentation.
*   If you change code, you **MUST** update the relevant `docs/` file.
*   If you make a decision, you **MUST** log it in `docs/DECISION_LOG.md`.

## 5. Safety Protocols
*   **Never** edit files outside of `AEON_Front_End_CDT`.
*   **Always** check `npm run build` after structural changes.
