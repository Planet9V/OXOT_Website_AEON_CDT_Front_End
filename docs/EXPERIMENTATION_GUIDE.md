# Experimentation Guide

"Fail fast, learn faster." — This project encourages radical UI experimentation.

## How to Create a Variant

Do not overwrite `app/page.tsx` when trying a new idea. Instead:

### Step 1: Create the Route
Create a new directory in `app/experiments/`:
```bash
aeon-frontend/
  src/
    app/
      experiments/
        minimal-dark-mode/   <-- Your Variant Name
          page.tsx
```

### Step 2: Build Freely
In your new `page.tsx`, you can try:
*   Different 3D camera angles.
*   New color palettes.
*   Alternative data visualization libraries.

**Example**:
```tsx
// app/experiments/minimal/page.tsx
export default function MinimalExperiment() {
  return (
    <div className="bg-white text-black">
       <h1>This is the 'Radical Light Mode' experiment</h1>
       <MyNew3DComponent />
    </div>
  )
}
```

### Step 3: Compare
Access your experiment at:
`http://localhost:3000/experiments/minimal-dark-mode`

Compare it with the main site at:
`http://localhost:3000`

### Step 4: Graduate
If the experiment is successful:
1.  Copy the code from your experiment `page.tsx` to `app/page.tsx`.
2.  (Optional) Keep the experiment folder as an archive, or delete it.
