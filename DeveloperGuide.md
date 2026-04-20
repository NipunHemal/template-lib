# Developer Guide: Ediflix Landing Template (ediflix-template)

Welcome to the documentation for contributing to and maintaining the `ediflix-template` npm package. This guide covers the application architecture, how the inline-editing system works, how to add new templates, and the build & publish pipeline.

---

## 1. Application Architecture

The `ediflix-template` codebase serves a dual purpose:

1. **An npm package library** under `src/` (compiled via `tsup` + `tailwindcss`).
2. **A Next.js playground app** under `dev/` for local development/testing of templates (not published to npm).

### Core Structure

```text
.
├── dev/                          # Next.js playground (local only)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   └── templates.ts          # selects template via NEXT_PUBLIC_TEMPLATE_ID
│   ├── next.config.ts
│   ├── postcss.config.mjs
│   ├── tailwind.config.ts
│   └── tsconfig.json
├── src/                          # NPM library source
│   ├── core/                     # inline editor runtime (public)
│   ├── context/                  # backward-compat exports (public)
│   ├── components/               # shared UI/template components
│   ├── templates/                # template modules + registry
│   │   ├── registry.ts
│   │   ├── types.ts
│   │   └── new-landing/
│   ├── EdiflixLandingTemplate.tsx # backward-compat wrapper API
│   └── index.ts                  # library entrypoint
├── tsup.config.ts
├── tsconfig.package.json
└── package.json
```

### The Inline Editing System (Editor runtime)

The inline editing magic is managed globally by the `EditorProvider` in `src/core/EditorProvider.tsx`.

For backward compatibility, `src/context/EditorContext.tsx` re-exports the same provider/hook types.

- **Editable markers:** The runtime looks for elements with `data-editable`, `data-field`, and (for images) `data-type="image"`.
- **Text elements:** When edit mode is enabled, the runtime sets `contentEditable` and captures updates on blur.
- **Images:** Clicking an editable image triggers a file picker; the file is read as a Base64 data URL and stored in the editor state.
- **Saving:** Templates can register a save handler via `setOnSave`, and consumers can pass an `onSave` callback to the playground or wrapper.

Tip: for new templates, prefer using the shared `Editable` component from `src/core/Editable.tsx` instead of manually wiring attributes.

---

## 2. Managing and Adding Templates

All templates follow a strict structural pattern. If you want to add a new template (e.g., `corporate`), follow these exact steps.

### Step 1: Create the Directory Structure

Create a new folder: `src/templates/corporate/`.

Recommended structure:

```text
src/templates/corporate/
  ├── template.ts
  ├── theme.ts
  ├── schema.ts
  ├── defaultData.ts
  ├── components/
  │   ├── Hero.tsx
  │   └── Features.tsx
  └── index.ts
```

### Step 2: Define the Schema (`schema.ts`)

Define the expected JSON structure using `zod`. This ensures type safety for the user.

```typescript
import { z } from "zod";

export const CorporateSchema = z.object({
  hero: z.object({
    title: z.string(),
    description: z.string(),
  }),
});
export type CorporateSchemaType = z.infer<typeof CorporateSchema>;
```

### Step 3: Define Default Data (`defaultData.ts`)

Create fallback placeholder content matching your schema.

```typescript
import type { CorporateSchemaType } from "./schema";

export const defaultData: CorporateSchemaType = {
  hero: { title: "Welcome", description: "Hello world" },
};
```

### Step 4: Build the UI components (`components/*`)

Build the visual layout using Tailwind CSS.
Prefer the shared `Editable` component to mark editable fields.

Example (using `Editable`):

```tsx
import { Editable } from "../../core";

export function Hero({ data }: { data: { title: string } }) {
  return <Editable as="h1" field="hero.title">{data.title}</Editable>;
}
```

### Step 5: Build the template entry (`template.ts`)

Create the exported template component. It should:

- Merge `data` with `defaultData`
- Render your components
- Wire edit mode via `useEditor()` (`setIsEditable`, `setOnSave`) if needed

### Step 6: Export the Template

1. Create `src/templates/corporate/index.ts` and export `template`, `schema`, `defaultData`, etc.
2. Register it in `src/templates/registry.ts` so the playground `Renderer` can find it.
3. Optionally re-export it from `src/templates/index.ts` or `src/index.ts` if you want it as a public API.

Example `src/templates/registry.ts` entry:

```ts
import { CorporateTemplate } from "./corporate/template";

export const templates = [
  // ...other templates
  { id: "corporate", label: "Corporate", Template: CorporateTemplate },
];
```

Note: `EdiflixLandingTemplate.tsx` is a backward-compat wrapper that uses the older `template="Modern" | "ClassicView" | "Natural"` API. New templates should be added to the registry + `Renderer` flow; only update `EdiflixLandingTemplate.tsx` if you need that older API.

### Step 7: Build behavior (important)

The published build is generated from `src/index.ts` using `tsup`.

- If your template is registered and reachable from exports/imports, it will be included automatically.
- If you add files that aren’t referenced from the entry graph, you may need to adjust `tsconfig.package.json` `include` to generate `.d.ts` for them.

---

## 3. Local Testing and Development

To test the application and view components while developing:

```bash
npm run dev
```

This starts the Next.js playground app (under `dev/`).

It usually runs at `http://localhost:3000`, but if that port is busy, Next will choose another port (e.g. `3001`).

### Selecting a template

The playground selects a template by `NEXT_PUBLIC_TEMPLATE_ID` (default is `new-landing`).

PowerShell examples:

```powershell
$env:NEXT_PUBLIC_TEMPLATE_ID='new-landing'; npm run dev
$env:NEXT_PUBLIC_TEMPLATE_ID='modern'; npm run dev
$env:NEXT_PUBLIC_TEMPLATE_ID='classic'; npm run dev
```

The selection logic is in `dev/src/templates.ts`.

The playground page is `dev/src/app/page.tsx` and uses the `Renderer` to load templates from the registry.

---

## 4. Building the Application

When a component is ready, you must compile the React code into Vanilla JS/ESM modules and minify the Tailwind CSS.

**To build everything at once:**

```bash
npm run build:package
```

Under the hood, this executes two separate scripts:

1. **`npm run build:lib`**: Uses `tsup` (entry `src/index.ts`) to produce `.js` (CJS), `.mjs` (ESM), and `.d.ts` type definitions in `dist/`.
2. **`npm run build:css`**: Builds a minified stylesheet at `dist/styles.css` from `dev/src/globals.css`.

---

## 5. Publishing to npm

Once built, you can publish the updated package to the npm registry.

1. **Bump the Version:** Update the `"version": "x.x.x"` string in `package.json`. Follow Semantic Versioning requirements (MAJOR.MINOR.PATCH).
2. **Commit changes:** Push your updated code and version bump to your version control (Git).
3. **Build:** Always ensure your `dist` folder is up to date.
   ```bash
   npm run build:package
   ```
4. **Publish:** Publish the module publicly.
   ```bash
   npm publish --access public
   ```

_(Note: Ensure you are logged into your npm account via the CLI using `npm login` before publishing.)_
