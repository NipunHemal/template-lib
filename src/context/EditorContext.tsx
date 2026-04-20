"use client";

// Backward-compat re-exports.
// Existing code can keep importing from `src/context/EditorContext`.

export { EditorProvider, EditorContext } from "../core/EditorProvider";
export { useEditor } from "../core/useEditor";
export type { EditorContextType } from "../core/types/editor";
