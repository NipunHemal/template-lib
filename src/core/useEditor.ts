"use client";

import { useContext } from "react";
import { EditorContext } from "./EditorProvider";

export function useEditor() {
  const context = useContext(EditorContext);
  if (context === undefined) {
    throw new Error("useEditor must be used within an EditorProvider");
  }
  return context;
}
