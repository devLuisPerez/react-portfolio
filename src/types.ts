// Shared types for portfolio content.

export type Stack = Record<string, string[]>;

export interface Project {
  n: string;
  name: string;
  tag: string;
  year: string;
  role: string;
  stack: string;
  blurb: string;
  url: string;
  status: string;
}

export interface ExperienceItem {
  from: string;
  to: string;
  org: string;
  role: string;
  detail: string;
}

export type NoteBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'code'; lang: string; text: string }
  | { type: 'quote'; text: string }
  | { type: 'ul'; items: string[] };

export interface Note {
  date: string;
  title: string;
  tag: string;
  blurb: string;
  mins: number;
  slug: string;
  body: NoteBlock[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  handle: string;
  role: string;
  location: string;
  timezone: string;
  status: string;
  email: string;
  bio_short: string;
  bio_long: string[];
  currently: string[];
  stack: Stack;
  projects: Project[];
  experience: ExperienceItem[];
  notes: Note[];
  social: SocialLink[];
}

export type Theme = 'light' | 'dark';

export type SectionId =
  | 'hero'
  | 'about'
  | 'work'
  | 'stack'
  | 'experience'
  | 'notes'
  | 'contact';

export interface PaletteItem {
  kind: 'go' | 'project' | 'note' | 'link' | 'cmd';
  label: string;
  meta?: string;
  target: string;
}
