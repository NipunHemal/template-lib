# Architecture

This is the target repo architecture you selected: **one NPM library** under `src/` plus a **Next.js playground app** under `dev/`.

## Folder Structure

```
.
├─ package.json
├─ src/                             # 🔥 NPM LIBRARY
│  ├─ core/
│  │  ├─ EditorProvider.tsx
│  │  ├─ Renderer.tsx
│  │  ├─ useEditor.ts
│  │  ├─ Editable.tsx
│  │  ├─ types/
│  │  └─ index.ts
│  ├─ templates/
│  │  ├─ registry.ts               # 🔥 central registry
│  │  ├─ types.ts
│  │  ├─ new-landing/
│  │  │  ├─ template.ts
│  │  │  ├─ theme.ts
│  │  │  ├─ schema.ts
│  │  │  ├─ defaultData.ts
│  │  │  ├─ components/
│  │  │  │  ├─ Hero.tsx
│  │  │  │  ├─ Features.tsx
│  │  │  │  └─ Pricing.tsx
│  │  │  └─ index.ts
│  │  ├─ modern/
│  │  └─ classic/
│  ├─ utils/
│  └─ index.ts
├─ dev/                             # 🔥 PLAYGROUND APP (Next.js)
│  ├─ src/
│  │  ├─ app/
│  │  │  ├─ page.tsx
│  │  │  └─ layout.tsx
│  │  ├─ templates.ts              # selects template from env
│  │  └─ globals.css
│  └─ next.config.ts
└─ scripts/
   └─ dev-runner.js                # CLI runner (optional)
```

## Responsibilities

### `src/core/*` (public runtime)

- `EditorProvider.tsx`: stores `isEditable`, `pageData`, `hasChanges`; provides `setIsEditable`, `updatePageData`, `saveChanges`, `discardChanges`, `setOnSave`.
- `useEditor.ts`: typed hook for the editor context.
- `Editable.tsx`: single standard way to render editable text/images (adds `data-editable`, `data-field`, and `data-type="image"`).
- `Renderer.tsx`: renders a template from `templates/registry.ts`, merges default + input + edits, wires save.

### `src/templates/*` (template modules)

- `registry.ts`: central list of templates (id/label/schema/defaultData/component).
- `types.ts`: shared types used by registry + renderer.
- Each template folder (example: `new-landing/`): owns `schema.ts`, `defaultData.ts`, `template.ts`, optional `theme.ts`, and its private `components/*`.

### `dev/*` (playground app)

- Not published to npm.
- Wraps pages with `EditorProvider` and renders one selected template (via `dev/src/templates.ts`).
