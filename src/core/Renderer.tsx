"use client";

import React from "react";
import { EditorProvider } from "./EditorProvider";
import { getTemplateById } from "../templates/registry";
import type { TemplateId } from "../templates/types";

export interface RendererProps {
  templateId: TemplateId;
  data?: unknown;
  isEditable?: boolean;
  onSave?: (data: unknown) => void;
}

export function Renderer({ templateId, data, isEditable, onSave }: RendererProps) {
  const template = getTemplateById(templateId);

  if (!template) {
    return <div>Template "{templateId}" not found.</div>;
  }

  const TemplateComponent = template.Template;

  return (
    <EditorProvider>
      <TemplateComponent data={data as any} isEditable={isEditable} onSave={onSave as any} />
    </EditorProvider>
  );
}
