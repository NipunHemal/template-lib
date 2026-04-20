import React from 'react';
import { ZodTypeAny, z } from 'zod';

type EditorPageData = Record<string, any>;
type EditorOnSaveCallback = (data: any) => void;
interface EditorContextType {
    isEditable: boolean;
    pageData: EditorPageData;
    hasChanges: boolean;
    setIsEditable: (value: boolean) => void;
    updatePageData: (key: string, value: any) => void;
    saveChanges: () => void;
    discardChanges: () => void;
    setOnSave: (cb: EditorOnSaveCallback) => void;
}

declare const EditorContext: React.Context<EditorContextType | undefined>;
declare const EditorProvider: React.FC<{
    children: React.ReactNode;
}>;

declare function useEditor(): EditorContextType;

type EditableType = "text" | "image";
type IntrinsicElementName = keyof React.JSX.IntrinsicElements;
type EditableProps<TAs extends IntrinsicElementName = "span"> = {
    as?: TAs;
    field: string;
    type?: EditableType;
} & Omit<React.JSX.IntrinsicElements[TAs], "as" | "children"> & {
    children?: React.ReactNode;
};
declare function Editable<TAs extends IntrinsicElementName = "span">({ as, field, type, children, ...rest }: EditableProps<TAs>): React.JSX.Element;

type TemplateId = "new-landing" | "modern" | "classic";
interface TemplateComponentProps<TData = unknown, TSave = unknown> {
    data?: Partial<TData> | unknown;
    isEditable?: boolean;
    onSave?: (data: TSave) => void;
}
interface TemplateDefinition {
    id: TemplateId;
    label: string;
    Schema?: ZodTypeAny;
    defaultData?: unknown;
    Template: React.ComponentType<any>;
}

interface RendererProps {
    templateId: TemplateId;
    data?: unknown;
    isEditable?: boolean;
    onSave?: (data: unknown) => void;
}
declare function Renderer({ templateId, data, isEditable, onSave }: RendererProps): React.JSX.Element;

declare const templates: TemplateDefinition[];
declare function getTemplateById(id: TemplateId): TemplateDefinition | undefined;

declare const NewLandingSchema: z.ZodObject<{
    hero: z.ZodObject<{
        badge: z.ZodString;
        title: z.ZodString;
        subtitle: z.ZodString;
        ctaText: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        badge: string;
        subtitle: string;
        ctaText: string;
    }, {
        title: string;
        badge: string;
        subtitle: string;
        ctaText: string;
    }>;
    features: z.ZodObject<{
        title: z.ZodString;
        items: z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            description: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            title: string;
            description: string;
        }, {
            title: string;
            description: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        title: string;
        items: {
            title: string;
            description: string;
        }[];
    }, {
        title: string;
        items: {
            title: string;
            description: string;
        }[];
    }>;
    pricing: z.ZodObject<{
        title: z.ZodString;
        plans: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            price: z.ZodString;
            note: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            price: string;
            note?: string | undefined;
        }, {
            name: string;
            price: string;
            note?: string | undefined;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        title: string;
        plans: {
            name: string;
            price: string;
            note?: string | undefined;
        }[];
    }, {
        title: string;
        plans: {
            name: string;
            price: string;
            note?: string | undefined;
        }[];
    }>;
}, "strip", z.ZodTypeAny, {
    hero: {
        title: string;
        badge: string;
        subtitle: string;
        ctaText: string;
    };
    features: {
        title: string;
        items: {
            title: string;
            description: string;
        }[];
    };
    pricing: {
        title: string;
        plans: {
            name: string;
            price: string;
            note?: string | undefined;
        }[];
    };
}, {
    hero: {
        title: string;
        badge: string;
        subtitle: string;
        ctaText: string;
    };
    features: {
        title: string;
        items: {
            title: string;
            description: string;
        }[];
    };
    pricing: {
        title: string;
        plans: {
            name: string;
            price: string;
            note?: string | undefined;
        }[];
    };
}>;
type NewLandingSchemaType = z.infer<typeof NewLandingSchema>;

interface NewLandingTemplateProps {
    data?: Partial<NewLandingSchemaType>;
    isEditable?: boolean;
    onSave?: (data: NewLandingSchemaType) => void;
}
declare function NewLandingTemplate({ data, isEditable, onSave, }: NewLandingTemplateProps): React.DetailedReactHTMLElement<{
    className: string;
}, HTMLElement>;

declare const defaultData: NewLandingSchemaType;

type NewLandingTheme = {
    wrapperClassName: string;
};
declare const newLandingTheme: NewLandingTheme;

declare const ModernTemplateSchema: z.ZodObject<{
    hero: z.ZodObject<{
        badge: z.ZodString;
        title: z.ZodString;
        titleAccent: z.ZodString;
        description: z.ZodString;
        ctaText: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        badge: string;
        ctaText: string;
        description: string;
        titleAccent: string;
    }, {
        title: string;
        badge: string;
        ctaText: string;
        description: string;
        titleAccent: string;
    }>;
    product: z.ZodObject<{
        image: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        image: string;
    }, {
        image: string;
    }>;
}, "strip", z.ZodTypeAny, {
    hero: {
        title: string;
        badge: string;
        ctaText: string;
        description: string;
        titleAccent: string;
    };
    product: {
        image: string;
    };
}, {
    hero: {
        title: string;
        badge: string;
        ctaText: string;
        description: string;
        titleAccent: string;
    };
    product: {
        image: string;
    };
}>;
type ModernTemplateSchemaType = z.infer<typeof ModernTemplateSchema>;

declare const ClassicViewSchema: z.ZodObject<{
    navbar: z.ZodObject<{
        logoText: z.ZodString;
        links: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            href: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            href: string;
        }, {
            label: string;
            href: string;
        }>, "many">;
        ctaText: z.ZodString;
        phoneNumber: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        ctaText: string;
        logoText: string;
        links: {
            label: string;
            href: string;
        }[];
        phoneNumber: string;
    }, {
        ctaText: string;
        logoText: string;
        links: {
            label: string;
            href: string;
        }[];
        phoneNumber: string;
    }>;
    hero: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        features: z.ZodArray<z.ZodString, "many">;
        ctaPrimaryText: z.ZodString;
        ctaSecondaryText: z.ZodString;
        phoneNumber: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        features: string[];
        description: string;
        phoneNumber: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
    }, {
        title: string;
        features: string[];
        description: string;
        phoneNumber: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
    }>;
    visual: z.ZodObject<{
        mainImage: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        mainImage: string;
    }, {
        mainImage: string;
    }>;
    testimonials: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        content: z.ZodString;
        rating: z.ZodNumber;
        avatar: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        content: string;
        rating: number;
        avatar: string;
    }, {
        name: string;
        content: string;
        rating: number;
        avatar: string;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    hero: {
        title: string;
        features: string[];
        description: string;
        phoneNumber: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
    };
    navbar: {
        ctaText: string;
        logoText: string;
        links: {
            label: string;
            href: string;
        }[];
        phoneNumber: string;
    };
    visual: {
        mainImage: string;
    };
    testimonials: {
        name: string;
        content: string;
        rating: number;
        avatar: string;
    }[];
}, {
    hero: {
        title: string;
        features: string[];
        description: string;
        phoneNumber: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
    };
    navbar: {
        ctaText: string;
        logoText: string;
        links: {
            label: string;
            href: string;
        }[];
        phoneNumber: string;
    };
    visual: {
        mainImage: string;
    };
    testimonials: {
        name: string;
        content: string;
        rating: number;
        avatar: string;
    }[];
}>;
type ClassicViewSchemaType = z.infer<typeof ClassicViewSchema>;

declare const NaturalTemplateSchema: z.ZodObject<{
    navbar: z.ZodObject<{
        logoText: z.ZodString;
        logoSubText: z.ZodString;
        links: z.ZodArray<z.ZodString, "many">;
        ctaText: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        ctaText: string;
        logoText: string;
        links: string[];
        logoSubText: string;
    }, {
        ctaText: string;
        logoText: string;
        links: string[];
        logoSubText: string;
    }>;
    hero: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        ctaPrimaryText: z.ZodString;
        ctaSecondaryText: z.ZodString;
        stats: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            label: string;
            value: string;
        }, {
            label: string;
            value: string;
        }>, "many">;
        image: z.ZodString;
        imageBadgeTitle: z.ZodString;
        imageBadgeDesc: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        image: string;
        description: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
        stats: {
            label: string;
            value: string;
        }[];
        imageBadgeTitle: string;
        imageBadgeDesc: string;
    }, {
        title: string;
        image: string;
        description: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
        stats: {
            label: string;
            value: string;
        }[];
        imageBadgeTitle: string;
        imageBadgeDesc: string;
    }>;
    whyUs: z.ZodObject<{
        sectionTitle: z.ZodString;
        features: z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            desc: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            title: string;
            desc: string;
        }, {
            title: string;
            desc: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        features: {
            title: string;
            desc: string;
        }[];
        sectionTitle: string;
    }, {
        features: {
            title: string;
            desc: string;
        }[];
        sectionTitle: string;
    }>;
    flowers: z.ZodObject<{
        sectionTitle: z.ZodString;
        ctaText: z.ZodString;
        items: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            img: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            img: string;
            name: string;
        }, {
            img: string;
            name: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        ctaText: string;
        items: {
            img: string;
            name: string;
        }[];
        sectionTitle: string;
    }, {
        ctaText: string;
        items: {
            img: string;
            name: string;
        }[];
        sectionTitle: string;
    }>;
    reviews: z.ZodObject<{
        sectionTitle: z.ZodString;
        items: z.ZodArray<z.ZodObject<{
            type: z.ZodString;
            quote: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            type: string;
            quote: string;
        }, {
            type: string;
            quote: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        items: {
            type: string;
            quote: string;
        }[];
        sectionTitle: string;
    }, {
        items: {
            type: string;
            quote: string;
        }[];
        sectionTitle: string;
    }>;
    contact: z.ZodObject<{
        title: z.ZodString;
        description: z.ZodString;
        buttonText: z.ZodString;
        footerText1: z.ZodString;
        footerText2: z.ZodString;
        footerText3: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        description: string;
        buttonText: string;
        footerText1: string;
        footerText2: string;
        footerText3: string;
    }, {
        title: string;
        description: string;
        buttonText: string;
        footerText1: string;
        footerText2: string;
        footerText3: string;
    }>;
}, "strip", z.ZodTypeAny, {
    hero: {
        title: string;
        image: string;
        description: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
        stats: {
            label: string;
            value: string;
        }[];
        imageBadgeTitle: string;
        imageBadgeDesc: string;
    };
    navbar: {
        ctaText: string;
        logoText: string;
        links: string[];
        logoSubText: string;
    };
    whyUs: {
        features: {
            title: string;
            desc: string;
        }[];
        sectionTitle: string;
    };
    flowers: {
        ctaText: string;
        items: {
            img: string;
            name: string;
        }[];
        sectionTitle: string;
    };
    reviews: {
        items: {
            type: string;
            quote: string;
        }[];
        sectionTitle: string;
    };
    contact: {
        title: string;
        description: string;
        buttonText: string;
        footerText1: string;
        footerText2: string;
        footerText3: string;
    };
}, {
    hero: {
        title: string;
        image: string;
        description: string;
        ctaPrimaryText: string;
        ctaSecondaryText: string;
        stats: {
            label: string;
            value: string;
        }[];
        imageBadgeTitle: string;
        imageBadgeDesc: string;
    };
    navbar: {
        ctaText: string;
        logoText: string;
        links: string[];
        logoSubText: string;
    };
    whyUs: {
        features: {
            title: string;
            desc: string;
        }[];
        sectionTitle: string;
    };
    flowers: {
        ctaText: string;
        items: {
            img: string;
            name: string;
        }[];
        sectionTitle: string;
    };
    reviews: {
        items: {
            type: string;
            quote: string;
        }[];
        sectionTitle: string;
    };
    contact: {
        title: string;
        description: string;
        buttonText: string;
        footerText1: string;
        footerText2: string;
        footerText3: string;
    };
}>;
type NaturalTemplateSchemaType = z.infer<typeof NaturalTemplateSchema>;

type TemplateType = 'Modern' | 'ClassicView' | 'Natural';
interface EdiflixLandingTemplateProps {
    template: TemplateType;
    data?: ModernTemplateSchemaType | ClassicViewSchemaType | NaturalTemplateSchemaType | any;
    isEditable?: boolean;
    onSave?: (data: any) => void;
}
declare function EdiflixLandingTemplate({ template, data, isEditable, onSave, }: EdiflixLandingTemplateProps): React.JSX.Element;

declare function Hi(): React.JSX.Element;

interface ModernTemplateProps {
    data?: Partial<ModernTemplateSchemaType>;
    isEditable?: boolean;
    onSave?: (data: ModernTemplateSchemaType) => void;
}
declare function ModernTemplate({ data, isEditable, onSave }: ModernTemplateProps): React.JSX.Element;

interface ClassicTemplateProps {
    data?: Partial<ClassicViewSchemaType>;
    isEditable?: boolean;
    onSave?: (data: ClassicViewSchemaType) => void;
}
declare function ClassicTemplate({ data: initialData, isEditable, onSave }: ClassicTemplateProps): React.JSX.Element;

interface NaturalTemplateProps {
    data?: Partial<NaturalTemplateSchemaType>;
    isEditable?: boolean;
    onSave?: (data: NaturalTemplateSchemaType) => void;
}
declare function NaturalTemplate({ data: initialData, isEditable, onSave }: NaturalTemplateProps): React.JSX.Element;

export { ClassicTemplate as ClassicView, ClassicViewSchema, type ClassicViewSchemaType, EdiflixLandingTemplate, Editable, EditorContext, type EditorContextType, type EditorOnSaveCallback, type EditorPageData, EditorProvider, Hi, ModernTemplate, ModernTemplateSchema, type ModernTemplateSchemaType, NaturalTemplateSchema, type NaturalTemplateSchemaType, NaturalTemplate as NaturalView, NewLandingSchema, type NewLandingSchemaType, NewLandingTemplate, type NewLandingTemplateProps, type NewLandingTheme, Renderer, type TemplateComponentProps, type TemplateDefinition, type TemplateId, getTemplateById, defaultData as newLandingDefaultData, newLandingTheme, templates, useEditor };
