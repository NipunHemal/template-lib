import type { TemplateId } from "../../src/templates/types";

export const DEFAULT_TEMPLATE_ID: TemplateId = "new-landing";

export function getSelectedTemplateId(): TemplateId {
  const fromEnv = process.env.NEXT_PUBLIC_TEMPLATE_ID as TemplateId | undefined;
  return fromEnv ?? DEFAULT_TEMPLATE_ID;
}
