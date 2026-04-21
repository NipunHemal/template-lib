import type React from "react";
import type { ZodTypeAny } from "zod";

export type TemplateId = "new-landing" | "modern" | "classic" | "asaEcon";

export interface TemplateComponentProps<TData = unknown, TSave = unknown> {
  data?: Partial<TData> | unknown;
  isEditable?: boolean;
  onSave?: (data: TSave) => void;
}

export interface TemplateDefinition {
  id: TemplateId;
  label: string;
  Schema?: ZodTypeAny;
  defaultData?: unknown;
  Template: React.ComponentType<any>;
}
