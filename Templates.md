# Templates

This repo ships multiple landing page templates.

There are two ways to render templates:

1) **Registry + Renderer (recommended for new templates)**
- Uses `src/templates/registry.ts`
- Select by id (`TemplateId`): `new-landing`, `modern`, `classic`
- Used by the playground app in `dev/`

2) **Legacy wrapper API (backward compatibility)**
- Component: `EdiflixLandingTemplate`
- Select by string union: `"Modern" | "ClassicView" | "Natural"`

---

## Quick Start (Playground)

Run the playground:

- `npm run dev`

Select template by env var:

- PowerShell:
  - `$env:NEXT_PUBLIC_TEMPLATE_ID='new-landing'; npm run dev`
  - `$env:NEXT_PUBLIC_TEMPLATE_ID='asaEcon'; npm run dev`
  - `$env:NEXT_PUBLIC_TEMPLATE_ID='modern'; npm run dev`
  - `$env:NEXT_PUBLIC_TEMPLATE_ID='classic'; npm run dev`

Default: `new-landing` (see `dev/src/templates.ts`).

---

## Recommended Runtime (Renderer)

Use the registry-based renderer:

- Import: `Renderer` from `src/core/Renderer.tsx` (public export via `src/index.ts`)
- The renderer resolves templates via `getTemplateById()` from the registry.

Props:
- `templateId`: `TemplateId`
- `isEditable`: boolean
- `onSave`: callback

---

## Template Catalog (Registry)

### 1) New Landing

- **Registry id:** `new-landing`
- **Label:** New Landing
- **Entry:** `src/templates/new-landing/template.ts`

Exports (public):
- `NewLandingTemplate`
- `NewLandingSchema`, `NewLandingSchemaType`
- `newLandingDefaultData`
- `newLandingTheme`, `NewLandingTheme`

Files:
- `src/templates/new-landing/template.ts`
- `src/templates/new-landing/theme.ts`
- `src/templates/new-landing/schema.ts`
- `src/templates/new-landing/defaultData.ts`
- `src/templates/new-landing/components/*`

Editability:
- Uses the new `src/core` editor runtime.
- Text/images are intended to be marked via `Editable` markers.


### 2) ASA Econ

- **Registry id:** `asaEcon`
- **Label:** ASA Econ
- **Entry:** `src/templates/asaEcon/template.ts`

Exports (public):
- `AsaEconTemplate`
- `AsaEconSchema`, `AsaEconSchemaType`
- `asaEconDefaultData`
- `asaEconTheme`, `AsaEconTheme`

Files:
- `src/templates/asaEcon/template.ts`
- `src/templates/asaEcon/theme.ts`
- `src/templates/asaEcon/schema.ts`
- `src/templates/asaEcon/defaultData.ts`
- `src/templates/asaEcon/components/*`

Editability:
- Navbar is intentionally non-editable.
- All other visible text and images are marked with `Editable`.


### 3) Modern

- **Registry id:** `modern`
- **Label:** Modern
- **Entry:** `src/templates/modern/Template.tsx`

Exports:
- `ModernTemplate` (also default export from `src/templates/modern/index.ts`)
- `ModernTemplateSchema`, `ModernTemplateSchemaType`

Schema highlights:
- `hero`: badge/title/titleAccent/description/ctaText
- `product`: image URL

Files:
- `src/templates/modern/Template.tsx`
- `src/templates/modern/View.tsx`
- `src/templates/modern/schema.ts`
- `src/templates/modern/defaultData.ts`

Editability:
- Modern’s implementation predates the new `Editable` helper.
- It still works with the current editor runtime.


### 4) Classic (Adapter)

- **Registry id:** `classic`
- **Label:** Classic
- **Entry:** `src/templates/classic/template.tsx`

Important:
- This is currently an adapter over the legacy ClassicView implementation.
- It re-exports `ClassicTemplate` from `src/templates/ClassicView/Template.tsx`.

Files:
- `src/templates/classic/template.tsx` (adapter)
- `src/templates/ClassicView/*` (legacy implementation)

Editability:
- Uses the legacy ClassicView editing wiring.

---

## Legacy Templates (Backward Compatibility)

These templates are still present and exported, but they are not part of the registry `TemplateId` union.

### ClassicView

- **Legacy key (EdiflixLandingTemplate):** `"ClassicView"`
- **Exports:** `ClassicViewSchema`, `ClassicViewSchemaType`, and `ClassicView` alias from `src/index.ts`
- **Folder:** `src/templates/ClassicView/`


### Natural

- **Legacy key (EdiflixLandingTemplate):** `"Natural"`
- **Exports:** `NaturalTemplateSchema`, `NaturalTemplateSchemaType`, and `NaturalView` alias from `src/index.ts`
- **Folder:** `src/templates/Natural/`

---

## Adding a New Template (Summary)

For a step-by-step AI-agent playbook, see:
- `agent/newTemplateImplement.md`

Minimum required structure:

```
src/templates/<id>/
  ├── template.ts
  ├── theme.ts
  ├── schema.ts
  ├── defaultData.ts
  ├── components/
  └── index.ts
```

Then:
- Add `<id>` to `TemplateId` in `src/templates/types.ts`
- Add the template to `src/templates/registry.ts`
- Validate via `dev/` playground using `NEXT_PUBLIC_TEMPLATE_ID`
