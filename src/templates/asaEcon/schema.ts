import { z } from "zod";

// Note: We intentionally keep this schema fairly permissive to match the
// source landing page's structure while still enabling type-safe editing.

export const AsaEconSchema = z.object({
  navbar: z.object({
    brand: z.string(),
    links: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    ),
    loginLabel: z.string(),
    enrollLabel: z.string(),
  }),

  hero: z.object({
    eyebrow: z.string(),
    titleBrand: z.string(),
    titleMain: z.string(),
    subtitle: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }),
  }),

  whyUs: z.object({
    badge: z.string(),
    titlePrefix: z.string(),
    titleBrand: z.string(),
    titleSuffix: z.string(),
    description: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        desc: z.string(),
        accent: z.string(),
        bgAccent: z.string(),
        // We keep icon as a string key; component maps it to a Lucide icon.
        icon: z.enum(["Sparkles", "Brain", "Globe", "Users"]),
      })
    ),
  }),

  popularClasses: z.object({
    badge: z.string(),
    title: z.string(),
    description: z.string(),
    viewAllLabel: z.string(),
    viewAllHref: z.string(),
    cardCtaLabel: z.string(),
    classes: z.array(
      z.object({
        icon: z.enum([
          "BarChart2",
          "Globe",
          "TrendingUp",
          "DollarSign",
          "BookOpen",
          "PieChart",
        ]),
        iconColor: z.string(),
        iconBg: z.string(),
        title: z.string(),
        teacher: z.string().optional(),
        duration: z.string().optional(),
        rating: z.number().optional(),
        reviews: z.number().optional(),
        tag: z.string(),
        tagColor: z.string(),
        // Optional description (not used on homepage but part of shared card)
        desc: z.string().optional(),
      })
    ),
  }),

  whatsAppCta: z.object({
    badge: z.string(),
    titleLine1: z.string(),
    titleLine2: z.string(),
    subtitle: z.string(),
    ctaLabel: z.string(),
    ctaHref: z.string(),
  }),

  instructor: z.object({
    eyebrow: z.string(),
    title: z.string(),
    bio: z.object({
      prefix: z.string(),
      highlight: z.string(),
      suffix: z.string(),
    }),
    image: z.object({
      src: z.string(),
      alt: z.string(),
    }),
    skills: z.array(
      z.object({
        icon: z.enum(["GraduationCap", "BookOpen", "Clock"]),
        title: z.string(),
        desc: z.string(),
      })
    ),
  }),

  privateJournal: z.object({
    titlePrefix: z.string(),
    titleAccent: z.string(),
    subtitle: z.string(),
    inputPlaceholder: z.string(),
    buttonLabel: z.string(),
  }),

  footer: z.object({
    brand: z.string(),
    copyright: z.string(),
    exploreTitle: z.string(),
    exploreLinks: z.array(z.object({ label: z.string(), href: z.string() })),
    resourcesTitle: z.string(),
    resourcesLinks: z.array(z.object({ label: z.string(), href: z.string() })),
    connectTitle: z.string(),
  }),
});

export type AsaEconSchemaType = z.infer<typeof AsaEconSchema>;
