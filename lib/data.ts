export type Profile = 'dev' | 'sec' | 'av';
export type Language = 'en' | 'es';

export interface ProjectId {
    title: string;
    description: string;
    link?: string;
    tech?: string[];
}

export interface Skill {
    name: string;
    level: number; // 0-100
    category?: string;
}

export interface ProjectItem {
    title: string;
    description: string;
    tags: string[];
    github?: string;
    link?: string;
    linkLabel?: string;
    featured?: boolean;
    /** `position`: qué parte se ve si la foto se recorta (clase de Tailwind). */
    image?: { src: string; alt: string; position?: string };
    /** Carta de una hoja en PDF, sin nada técnico (en español). */
    letter?: string;
    /** Dónde y cuándo: «Konrradf · 2024–2026». */
    context?: string;
    /** La cifra que resume el proyecto. Si no hay imagen, ocupa el lugar de la imagen. */
    metric?: { value: string; label: string };
    /** Gráfica propia en lugar de imagen. */
    visual?: 'mrs-por-ano';
}

export interface ExperienceItem {
    company: string;
    role: string;
    period: string;
    location?: string;
    description: string;
    tags?: string[];
    tagColor?: string;
}

export interface EducationItem {
    institution: string;
    degree: string;
    period: string;
    description?: string;
}

export interface ProfileData {
    hero: {
        title: string;
        subtitle: string;
        description: string;
        availableText: string;
        contactButton: string;
    };
    skills: {
        title: string;
        description: string;
        items: Skill[];
        categories: {
            title: string;
            items: string[];
        }[];
    };
    projects?: {
        title: string;
        description: string;
        items: ProjectItem[];
    };
    experience: {
        title: string;
        items: ExperienceItem[];
        caseStudy?: { label: string; url: string };
    };
    education: {
        title: string;
        items: EducationItem[];
    };
    contact: {
        title: string;
        description: string;
        form: {
            name: string;
            email: string;
            message: string;
            send: string;
        };
    };
    navbar: {
        items: { label: string; href: string }[];
    }
}

// ─── Import per-profile data ──────────────────────────────────────────────────
import { devData } from './data-dev';
import { secData } from './data-sec';
import { avData } from './data-av';

export const portfolioData: Record<Language, Record<Profile, ProfileData>> = {
    en: {
        dev: devData.en,
        sec: secData.en,
        av: avData.en,
    },
    es: {
        dev: devData.es,
        sec: secData.es,
        av: avData.es,
    },
};
