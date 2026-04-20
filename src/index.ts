export * from "./core";
export * from "./templates";

// Backward-compat exports (existing names)
export { EdiflixLandingTemplate } from "./EdiflixLandingTemplate";
export { default as Hi } from "./components/Hi";

export { ModernTemplate } from "./templates/modern/Template";
export { ModernTemplateSchema, type ModernTemplateSchemaType } from "./templates/modern/schema";

export { ClassicTemplate as ClassicView } from "./templates/ClassicView/Template";
export { ClassicViewSchema, type ClassicViewSchemaType } from "./templates/ClassicView/schema";

export { NaturalTemplate as NaturalView } from "./templates/Natural/Template";
export { NaturalTemplateSchema, type NaturalTemplateSchemaType } from "./templates/Natural/schema";

export { EditorProvider, useEditor } from "./context/EditorContext";
