import { z } from "zod";

export const NewLandingSchema = z.object({
  hero: z.object({
    badge: z.string(),
    title: z.string(),
    subtitle: z.string(),
    ctaText: z.string(),
  }),
  features: z.object({
    title: z.string(),
    items: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })),
  }),
  pricing: z.object({
    title: z.string(),
    plans: z.array(z.object({
      name: z.string(),
      price: z.string(),
      note: z.string().optional(),
    })),
  }),
});

export type NewLandingSchemaType = z.infer<typeof NewLandingSchema>;
