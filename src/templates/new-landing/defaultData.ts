import type { NewLandingSchemaType } from "./schema";

export const defaultData: NewLandingSchemaType = {
  hero: {
    badge: "New",
    title: "Your New Landing Page",
    subtitle: "Editable, reusable, and ready for production.",
    ctaText: "Get Started",
  },
  features: {
    title: "Features",
    items: [
      { title: "Inline Editing", description: "Edit text and images in-place." },
      { title: "Template Registry", description: "Select templates by id." },
      { title: "Single NPM Package", description: "Publish one library." },
    ],
  },
  pricing: {
    title: "Pricing",
    plans: [
      { name: "Starter", price: "$9/mo", note: "Best for testing" },
      { name: "Pro", price: "$29/mo", note: "Most popular" },
      { name: "Enterprise", price: "Contact", note: "Custom" },
    ],
  },
};
