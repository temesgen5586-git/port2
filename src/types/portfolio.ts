import type { StaticImageData } from 'next/image';

export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Tools';
export type SocialPlatform = 'github' | 'linkedin' | 'telegram' | 'facebook' | 'instagram' | 'email';

export interface Skill {
  name: string;
  category: SkillCategory;
  /** File name (without extension) inside /public/icons. */
  icon: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Web App' | 'Management System';
  problem: string;
  builtWith: string;
  frameworks: readonly string[];
  languages: readonly string[];
  tools: readonly string[];
  result: string;
  objectives: readonly string[];
  features: readonly string[];
  /** Shown as "Planned" so it is never mistaken for shipped work. */
  roadmap: readonly string[];
  tech: readonly string[];
  architecture: string;
  accentColor: string;
  image: StaticImageData;
  imageAlt: string;
  githubUrl: string;
  demoUrl: string | null;
  /** Add a URL when the project is deployed; the button appears automatically. */
  liveUrl: string | null;
}

export type ExperienceKind = 'Professional employment' | 'Academic' | 'Personal & team projects';

export interface ExperienceEntry {
  kind: ExperienceKind;
  role: string;
  organization: string;
  period: string;
  highlights: readonly string[];
  tech: readonly string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  status: string;
  expectedGraduation: string;
  courses: readonly string[];
}

export interface NavigationItem { href: string; label: string; icon: string }
export interface SocialLink { platform: SocialPlatform; label: string; href: string }

export interface ContactPayload { name: string; email: string; subject: string; message: string }
