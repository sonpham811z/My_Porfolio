// ============================================
// SHARED TYPE DEFINITIONS
// All interfaces used across the portfolio
// ============================================

/** Personal information displayed in hero + metadata */
export interface PersonalInfo {
  name: string;
  title: string;
  roles: string[];
  bio: string;
  email: string;
  location: string;
  university: string;
  avatar?: string;
  phone?: string;
  socials: {
    github?: string;
    linkedin?: string;
    facebook?: string;
    website?: string;
    medium?: string;
    twitter?: string;
  };
  resumeUrl?: string;
}

/** Navigation menu item */
export interface NavItem {
  label: string;
  href: string;
  icon: string; // lucide-react icon name
}

/** Work experience or education entry */
export interface ExperienceEntry {
  id: string;
  type: "education" | "internship" | "freelance" | "project" | "opensource" | "research";
  role: string;
  organization: string;
  organizationUrl?: string;
  /** Path to company/organization logo in /public */
  logo?: string;
  location?: string;
  period: string;
  description: string;
  technologies: string[];
  highlights?: string[];
}

/** Project case study */
export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  challenges?: string[];
  architectureHighlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  /** Filter categories e.g. ["Backend", "DevOps"] */
  categories: string[];
  /** Display period e.g. "Jan, 2025 - Mar, 2025" */
  period: string;
  /** Emoji shown before title */
  emoji: string;
  /** CSS gradient for placeholder preview */
  gradient: string;
}

/** Skill category with items */
export interface SkillCategory {
  name: string;
  icon: string;
  /** 0-100: overall proficiency for progress bar */
  progress: number;
  /** Tailwind/CSS gradient string for the icon box background */
  gradient: string;
  skills: Skill[];
}

/** Individual skill */
export interface Skill {
  name: string;
  /** 1-3: beginner=1, intermediate=2, advanced=3 */
  level: 1 | 2 | 3;
}

/** Blog post from Medium RSS */
export interface BlogPost {
  title: string;
  excerpt: string;
  url: string;
  publishedAt: string;
  readingTime?: string;
  categories?: string[];
}
