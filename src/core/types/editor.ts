// Editing collects changes as a simple key/value map.
// Kept as `any` for backward-compat with templates that expect full schema objects.
export type EditorPageData = Record<string, any>;

export type EditorOnSaveCallback = (data: any) => void;

export interface EditorContextType {
  isEditable: boolean;
  pageData: EditorPageData;
  hasChanges: boolean;
  setIsEditable: (value: boolean) => void;
  updatePageData: (key: string, value: any) => void;
  saveChanges: () => void;
  discardChanges: () => void;
  setOnSave: (cb: EditorOnSaveCallback) => void;
}
