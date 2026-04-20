"use client";

import { Renderer } from "../../../src/core";
import { getSelectedTemplateId } from "../templates";

export default function Page() {
  const templateId = getSelectedTemplateId();

  return (
    <Renderer
      templateId={templateId}
      isEditable={true}
      onSave={(data) => {
        // eslint-disable-next-line no-console
        console.log("Saved:", data);
      }}
    />
  );
}
