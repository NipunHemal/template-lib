# AI Agent Guide — Convert a Next.js Landing Page into a New Library Template

This guide tells an AI coding agent how to convert an existing **Next.js landing page project** into a **new template module** inside this repo (`ediflix-template`) **without changing the original design/theme/fonts**.

## Goal

Given:
- This repo (the npm template library)
- Another Next.js landing page project (source)

Produce:
- A new template module inside `src/templates/<new-template-id>/` that:
  - Preserves the exact look/feel (theme, typography, spacing, layout, Tailwind classes)
  - Moves all hardcoded page content into `defaultData.ts`
  - Uses this repo’s inline editor runtime (`src/core`) to make content editable
  - **Does NOT make Navbar editable** (no editable markers inside navbar)
  - Uses **online placeholder images** (no local image files committed)

## Hard Rules (must follow)

1. **Do not change theme/design/font**
   - Keep original class names and styling as-is.
   - Do not “normalize” Tailwind tokens or replace colors.
   - Do not introduce new fonts.

2. **Navbar is NOT editable**
   - No `Editable` usage in the navbar component.
   - No `data-editable="true"` elements inside navbar.
   - Navbar content can still come from `defaultData.ts`, but must remain non-editable.

3. **Default content lives in `defaultData.ts`**
   - Remove hardcoded strings/URLs from React components; reference `data` instead.
   - The source Next app’s visible content becomes the template’s `defaultData`.

4. **Images: online placeholders only**
   - Do **not** copy image files into `public/` or the repo.
   - Use public random placeholder images (examples below).

5. **Template structure must match this repo**

```
src/templates/<new-template-id>/
  ├── template.ts
  ├── theme.ts
  ├── schema.ts
  ├── defaultData.ts
  ├── components/
  │   └── ...
  └── index.ts
```

## Repo Concepts (what the agent must use)

- Editable field marker component: `Editable` from `src/core/Editable.tsx`
  - Text: `<Editable field="hero.title">Hello</Editable>`
  - Image: `<Editable as="img" type="image" field="hero.image" src={...} alt="..." />`

- Editor runtime behavior: `src/core/EditorProvider.tsx`
  - When `isEditable=true`, it:
    - Sets `contentEditable` on elements with `data-editable="true"`
    - Saves text changes to a flat map: `{ [field: string]: value }`
    - For images with `data-type="image"`, opens file picker and stores Base64 data URLs

- Template registration: `src/templates/registry.ts`
- Template ID type: `src/templates/types.ts` (`TemplateId` union)

Related project docs (must follow):
- `DeveloperGuide.md` (repo architecture, playground, build/publish)
- `Templates.md` (template catalog; must be updated when adding templates)

## Recommended Placeholder Image URLs

Use stable seeds to reduce visual jitter across reloads:
- `https://picsum.photos/seed/<seed>/1200/800`
- `https://picsum.photos/seed/<seed>/800/600`
- `https://placehold.co/1200x800/png?text=Hero`

Prefer `picsum.photos` with explicit sizes.

## Conversion Workflow (Step-by-step)

### Step 0 — Bring both projects into one parent folder

Preferred layout:

```
<workspace-root>/
  template-libry/          # this repo
  source-next-landing/     # the external landing page project
```

The agent should read from `source-next-landing/` but implement changes only in `template-libry/`.

### Step 1 — Audit the source landing page

Agent checklist:
- Identify the page entry (commonly `app/page.tsx` or `pages/index.tsx`).
- List major sections in order (Navbar, Hero, Features, Testimonials, Pricing, FAQ, Footer, etc.).
- Identify:
  - Text that should be editable (headlines, subtitles, CTA labels, feature titles/descriptions, etc.)
  - Images that should be editable (hero image, product shots)
  - Content that should remain fixed (icons, decorative SVGs, layout wrappers)

### Step 2 — Choose a new template id

Rules for `<new-template-id>`:
- Kebab-case, short: e.g. `saas-landing`, `product-launch`, `agency-one`

You must update:
- `src/templates/types.ts` → add the id to `TemplateId`
- `src/templates/registry.ts` → add it to the `templates` list

### Step 3 — Create the folder structure

Create:
- `src/templates/<new-template-id>/components/`
- `template.ts`, `theme.ts`, `schema.ts`, `defaultData.ts`, `index.ts`

### Step 4 — Move UI into components without changing design

For each source section:
- Copy the JSX and class names as-is.
- Keep layout wrappers intact.
- Replace Next-specific things only when required:
  - If source uses `next/image`, you may switch to a plain `img` **only if necessary** to work in a library context.
  - If you keep `next/image`, ensure the consuming environment supports it (this repo uses Next in `dev/`).

Place each section in `components/` (recommended):
- `Navbar.tsx` (non-editable)
- `Hero.tsx`
- `Features.tsx`
- etc.

### Step 5 — Design the schema (`schema.ts`)

Use `zod` and keep it minimal but complete.

Guidelines:
- Prefer nested objects by section: `navbar`, `hero`, `features`, `pricing`, ...
- Arrays for repeated items.

Example:

```ts
import { z } from "zod";

export const MyTemplateSchema = z.object({
  navbar: z.object({
    brand: z.string(),
    links: z.array(z.string()),
    ctaText: z.string(),
  }),
  hero: z.object({
    title: z.string(),
    subtitle: z.string(),
    ctaPrimary: z.string(),
    image: z.string(),
  }),
});

export type MyTemplateSchemaType = z.infer<typeof MyTemplateSchema>;
```

### Step 6 — Build `defaultData.ts`

Extract the source app’s displayed content into `defaultData`.

- Text: copy exact strings from the source
- Images: replace with online placeholders (picsum/placehold)

Example:

```ts
import type { MyTemplateSchemaType } from "./schema";

export const defaultData: MyTemplateSchemaType = {
  navbar: {
    brand: "Acme",
    links: ["Features", "Pricing", "FAQ"],
    ctaText: "Get Started",
  },
  hero: {
    title: "Ship faster",
    subtitle: "Everything you need to launch.",
    ctaPrimary: "Start free",
    image: "https://picsum.photos/seed/acme-hero/1200/800",
  },
};
```

### Step 7 — Wire editability (text + images)

#### 7.1 Text fields

Wrap user-editable text with `Editable`.

Example:

```tsx
import { Editable } from "../../../core";

export function Hero({ data }: { data: { title: string } }) {
  return (
    <Editable as="h1" field="hero.title" className="text-4xl font-bold">
      {data.title}
    </Editable>
  );
}
```

Field naming conventions:
- Use dot-paths: `hero.title`, `features.title`
- For arrays: use index: `features.items.0.title`
  - Keep indices stable (don’t use random keys)

#### 7.2 Images (editable)

Use `Editable` with `as="img"` and `type="image"`.

```tsx
<Editable
  as="img"
  type="image"
  field="hero.image"
  src={data.hero.image}
  alt="Hero"
  className="rounded-xl"
/>
```

When edited, the runtime stores a Base64 data URL into `pageData["hero.image"]`.

#### 7.3 Navbar must NOT be editable

- Render navbar text normally (no `Editable` wrappers)
- Do not add `data-editable` attributes manually

Good:

```tsx
export function Navbar({ data }: { data: { brand: string } }) {
  return <div className="...">{data.brand}</div>;
}
```

Bad:

```tsx
// DO NOT DO THIS
<Editable field="navbar.brand">{data.brand}</Editable>
```

### Step 8 — Implement `theme.ts`

`theme.ts` should contain only non-content presentation decisions that may be reused.

Keep it minimal (example):

```ts
export type MyTemplateTheme = {
  wrapperClassName: string;
};

export const myTemplateTheme: MyTemplateTheme = {
  wrapperClassName: "min-h-screen bg-background text-foreground",
};
```

Do not introduce new colors/tokens.

### Step 9 — Implement the template entry (`template.ts`)

Responsibilities:
- Merge input `data` with `defaultData`
- Render the sections
- Respect `isEditable`
- Register `onSave` via `useEditor().setOnSave`

Important: The editor runtime collects edits into a flat `pageData` map.

Recommended save behavior (consistent with `new-landing`):
- Call `onSave({ ...mergedData, __changes: changes })`
  - This avoids writing a complex “apply changes” engine per-template.

Pseudo:

```ts
"use client";

import React, { useEffect, useMemo } from "react";
import { useEditor } from "../../core";
import { mergeWithDefaults } from "../../utils";
import { defaultData } from "./defaultData";
import type { MyTemplateSchemaType } from "./schema";

export function MyTemplate({ data, isEditable = false, onSave }: {
  data?: Partial<MyTemplateSchemaType>;
  isEditable?: boolean;
  onSave?: (data: any) => void;
}) {
  const { setIsEditable, setOnSave } = useEditor();

  useEffect(() => setIsEditable(isEditable), [isEditable, setIsEditable]);

  const mergedData = useMemo(
    () => mergeWithDefaults(data as any, defaultData),
    [data]
  );

  useEffect(() => {
    if (!onSave) return;
    setOnSave((changes) => onSave({ ...(mergedData as any), __changes: changes }));
  }, [onSave, setOnSave, mergedData]);

  return React.createElement("div", null /* render your components */);
}
```

### Step 10 — Create `index.ts`

Export the public items:

```ts
export { MyTemplate } from "./template";
export { MyTemplateSchema } from "./schema";
export type { MyTemplateSchemaType } from "./schema";
export { defaultData as myTemplateDefaultData } from "./defaultData";
export { myTemplateTheme } from "./theme";
```

### Step 11 — Register the template

Update:
- `src/templates/types.ts` → add id to `TemplateId`
- `src/templates/registry.ts` → add new entry

Example:

```ts
import { MyTemplate } from "./my-template/template";

export const templates = [
  // ...other templates
  { id: "my-template", label: "My Template", Template: MyTemplate },
];
```

Important: in this repo the registry is typed (`TemplateDefinition[]`) and `TemplateId` is a union.
So you must:
- Add `"my-template"` to `TemplateId` in `src/templates/types.ts`
- Add the entry to the `templates` array in `src/templates/registry.ts`
- Ensure the import path matches your folder and `template.ts` entry

### Step 12 — Validate in the playground

Commands:
- `npm run typecheck`
- `npm run dev`

Select the new template:

```powershell
$env:NEXT_PUBLIC_TEMPLATE_ID='<new-template-id>'; npm run dev
```

Manual checks:
- Page renders identical to the source design
- Editable text highlights on hover (except navbar)
- Clicking editable images opens file picker
- Editing text triggers changes
- Saving triggers `onSave` in the playground

---

## After Implementation (Library Integration + Quality Gates)

This section is mandatory after you finish the UI conversion.

### A) Ensure it is correctly “set in the template library”

Checklist:
- The template is registered in `src/templates/registry.ts`.
- `src/templates/types.ts` `TemplateId` includes your id.
- `src/templates/<id>/index.ts` exports the template + schema + defaultData + theme.
- (Optional) `src/templates/index.ts` and/or `src/index.ts` re-export your template module if it must be a public API.

### B) Fix Type Issues

Run:
- `npm run typecheck`

If it fails:
- Fix import paths and path casing (Windows is case-insensitive, but TS enforces consistent casing).
- Ensure your `Editable` usage matches `src/core/Editable.tsx`:
  - For text: omit `type` (default `text`)
  - For images: `type="image"` and `as="img"`
- Ensure you did not make navbar editable (no `Editable` wrappers inside navbar).

### C) Fix Build Issues (publish pipeline)

Run:
- `npm run build:lib`
- `npm run build:package`

If build fails:
- Confirm the new files are reachable from `src/index.ts` (directly or via registry exports) so `tsup` can include them.
- If type definitions are missing for unreferenced files, update `tsconfig.package.json` `include` only if needed.

### D) Validate in dev playground

Run:
- `npm run dev`

Select your template:

```powershell
$env:NEXT_PUBLIC_TEMPLATE_ID='<new-template-id>'; npm run dev
```

Confirm:
- The page compiles (`GET / 200` in terminal)
- Tailwind styles are present
- Text/images are editable as expected
- Navbar is NOT editable

### E) Update docs (required)

1) Update `Templates.md`
- Add your new template to **Template Catalog (Registry)**:
  - id
  - label
  - entry file (`src/templates/<id>/template.ts`)
  - exports (template/schema types/defaultData/theme)
  - editability notes (navbar not editable)

2) (Optional) Update `DeveloperGuide.md`
- Only if the new template introduces a new rule or a new dev step.

---

## Agent Quality Bar (do not skip)

Before marking work “done”, verify:
- No design regressions vs source project
- No new dependencies unless absolutely required
- No local image assets added (online placeholders only)
- No navbar edit markers
- `npm run typecheck` passes
- `npm run build:lib` passes
- `npm run dev` renders the template

## Editable Mapping Strategy (how to decide what becomes editable)

Make editable:
- Hero title/subtitle/CTAs
- Section headings + descriptions
- Feature cards (title/description)
- Testimonials text + names (optional)
- Pricing plan names + prices (optional)
- Footer contact text (optional)
- Main marketing images

Do NOT make editable:
- Navbar (entirely)
- Icon components / decorative SVG shapes
- Layout-only wrappers

## Notes about “different theme/fonts” per template

This library can host templates with different themes. The agent must:
- Keep the original template’s styling intact within its own component tree
- Avoid applying global resets or shared theme overrides that would change other templates

If the source app relies on global CSS, copy only what is needed into the template (prefer co-locating CSS or using existing Tailwind classes). Do not modify root `tailwind.config.ts` theme tokens unless absolutely necessary.

## Deliverables Checklist

- [ ] `src/templates/<new-template-id>/` structure matches the contract
- [ ] `schema.ts` + `defaultData.ts` created
- [ ] All non-navbar text fields converted to `Editable`
- [ ] Editable images converted to `Editable as="img" type="image"`
- [ ] Navbar has **zero** editable markers
- [ ] Uses online placeholder images (no committed image assets)
- [ ] Registered in `registry.ts` + `TemplateId` updated
- [ ] `npm run typecheck` passes
- [ ] `npm run dev` renders the template

Additional required deliverables:
- [ ] `npm run build:lib` passes
- [ ] `npm run build:package` passes
- [ ] `Templates.md` updated with the new template details
