import type { TemplateDefinition, TemplateId } from "./types";

import { NewLandingTemplate } from "./new-landing/template";

// Adapters around existing templates (keeps behavior while we migrate internals)
import { ModernTemplate } from "./modern/Template";
import { ClassicTemplateAdapter } from "./classic/template";

export const templates: TemplateDefinition[] = [
  {
    id: "new-landing",
    label: "New Landing",
    Template: NewLandingTemplate,
  },
  {
    id: "modern",
    label: "Modern",
    Template: ModernTemplate,
  },
  {
    id: "classic",
    label: "Classic",
    Template: ClassicTemplateAdapter,
  },
];

export function getTemplateById(id: TemplateId): TemplateDefinition | undefined {
  return templates.find((t) => t.id === id);
}
