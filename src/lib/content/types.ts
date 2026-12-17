export type ProjectStatus = 'Active' | 'Completed' | 'Archived';

export type ChapterId = '01' | '02' | '03' | '04';

export interface ChapterMeta {
  id: ChapterId;
  title: string;
  shortTitle: string;
  description: string;
  slugs: readonly string[];
}

export interface ProjectSectionAnchor {
  id: string;
  number: string;
  title: string;
}

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  tagline: string;
  domain: string;
  date_range: string;
  role: string;
  status: string;
  tech_stack: string[];
  repo_url: string;
  featured: boolean;
}

export interface ProjectRecord {
  title: string;
  slug: string;
  tagline: string;
  domain: string;
  domains: string[];
  chapterId: ChapterId;
  chapterTitle: string;
  code: string;
  dateRange: string;
  datePending: boolean;
  roleSummary: string;
  roleDetail: string;
  rolePending: boolean;
  status: ProjectStatus;
  techStack: string[];
  repoUrl: string;
  featured: boolean;
  isFlagship: boolean;
  summaryQuote: string;
  bodyHtml: string;
  sections: ProjectSectionAnchor[];
  mediaFiles: string[];
  mediaNotes: string;
  verificationNotes: string[];
  rawVerifyFields: string[];
}

export interface ExperienceItem {
  organization: string;
  role: string;
  location: string;
  dates: string;
  summary: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  dates: string;
  coursework: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ContactItem {
  label: string;
  display: string;
  href: string;
  external: boolean;
}
