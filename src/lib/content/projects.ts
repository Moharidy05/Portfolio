import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { FLAGSHIP_SLUGS, resolveChapterForSlug } from './chapters';
import { parseProjectMarkdownBody } from './markdown';
import type { ProjectFrontmatter, ProjectRecord, ProjectStatus } from './types';

const PROJECTS_DIR = path.resolve(process.cwd(), 'portfolio-projects');
const PUBLIC_PROJECTS_DIR = path.resolve(process.cwd(), 'public', 'projects');
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.svg']);

function normalizeStatus(raw: unknown): ProjectStatus {
  const value = String(raw ?? '').trim().toLowerCase();
  if (value === 'active') return 'Active';
  if (value === 'archived') return 'Archived';
  return 'Completed';
}

function parseDateRange(raw: unknown): {
  dateRange: string;
  datePending: boolean;
  hasVerify: boolean;
} {
  const text = String(raw ?? '').trim();
  const hasVerify = /\[VERIFY\]/i.test(text);
  const cleaned = text.replace(/\s*\[VERIFY\]/gi, '').trim();

  if (!cleaned || /^unknown$/i.test(cleaned)) {
    return { dateRange: 'Date TBD', datePending: true, hasVerify };
  }

  return { dateRange: cleaned, datePending: hasVerify, hasVerify };
}

function parseRole(raw: unknown): {
  roleSummary: string;
  roleDetail: string;
  rolePending: boolean;
  hasVerify: boolean;
} {
  const text = String(raw ?? '').trim();
  const hasVerify = /\[VERIFY\]/i.test(text);
  const cleaned = text.replace(/\s*\[VERIFY\]/gi, '').trim();

  if (!cleaned || /^not specified/i.test(cleaned)) {
    return {
      roleSummary: 'Role TBD',
      roleDetail: '',
      rolePending: true,
      hasVerify,
    };
  }

  const splitMatch = cleaned.match(/^(Team|Solo)\s*(?:[—–-]\s*(.+))?$/i);
  if (splitMatch) {
    const label = splitMatch[1][0].toUpperCase() + splitMatch[1].slice(1).toLowerCase();
    return {
      roleSummary: label,
      roleDetail: (splitMatch[2] ?? '').trim(),
      rolePending: hasVerify,
      hasVerify,
    };
  }

  return {
    roleSummary: cleaned,
    roleDetail: '',
    rolePending: hasVerify,
    hasVerify,
  };
}

function readMediaFilesForSlug(slug: string): string[] {
  const dir = path.join(PUBLIC_PROJECTS_DIR, slug);
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => `/projects/${slug}/${entry.name}`)
    .sort();
}

let cachedProjects: ProjectRecord[] | null = null;

function loadAllProjectsRaw(): Array<ProjectRecord & { _orderIndex: number }> {
  const files = fs
    .readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && entry.name.toLowerCase() !== 'readme.md')
    .map((entry) => entry.name);

  const records: Array<ProjectRecord & { _orderIndex: number }> = [];

  for (const filename of files) {
    const fullPath = path.join(PROJECTS_DIR, filename);
    const rawFile = fs.readFileSync(fullPath, 'utf-8');
    const parsed = matter(rawFile);
    const fm = parsed.data as Partial<ProjectFrontmatter>;

    const slug = String(fm.slug ?? filename.replace(/\.md$/i, '')).trim();
    const title = String(fm.title ?? slug).trim();
    const tagline = String(fm.tagline ?? '').trim();
    const domain = String(fm.domain ?? '').trim();
    const domains = domain
      .split('|')
      .map((part) => part.trim())
      .filter(Boolean);

    const chapterInfo = resolveChapterForSlug(slug);
    const dateInfo = parseDateRange(fm.date_range);
    const roleInfo = parseRole(fm.role);
    const status = normalizeStatus(fm.status);
    const techStack = Array.isArray(fm.tech_stack)
      ? fm.tech_stack.map((item) => String(item).trim()).filter(Boolean)
      : [];

    const repoUrl = String(fm.repo_url ?? '').trim();
    const featured = Boolean(fm.featured);
    const isFlagship = FLAGSHIP_SLUGS.includes(slug);

    const bodyParsed = parseProjectMarkdownBody(parsed.content);
    const rawVerifyFields: string[] = [];
    if (dateInfo.hasVerify) rawVerifyFields.push('date_range');
    if (roleInfo.hasVerify) rawVerifyFields.push('role');
    if (!repoUrl) rawVerifyFields.push('repo_url');

    records.push({
      title,
      slug,
      tagline,
      domain,
      domains,
      chapterId: chapterInfo.chapterId,
      chapterTitle: chapterInfo.chapterTitle,
      code: chapterInfo.code,
      dateRange: dateInfo.dateRange,
      datePending: dateInfo.datePending,
      roleSummary: roleInfo.roleSummary,
      roleDetail: roleInfo.roleDetail,
      rolePending: roleInfo.rolePending,
      status,
      techStack,
      repoUrl,
      featured,
      isFlagship,
      summaryQuote: bodyParsed.summaryQuote || tagline,
      bodyHtml: bodyParsed.bodyHtml,
      sections: bodyParsed.sections,
      mediaFiles: readMediaFilesForSlug(slug),
      mediaNotes: bodyParsed.mediaNotes,
      verificationNotes: bodyParsed.verificationNotes,
      rawVerifyFields,
      _orderIndex: chapterInfo.orderIndex,
    });
  }

  return records;
}

/**
 * Returns all 10 remaining projects sorted with Flagships first, then featured builds,
 * then remaining builds in canonical chapter order (01.x -> 04.x).
 */
export function getAllProjects(): ProjectRecord[] {
  if (cachedProjects) return cachedProjects;

  const records = loadAllProjectsRaw();
  records.sort((a, b) => {
    const rankA = a.isFlagship ? 0 : a.featured ? 1 : 2;
    const rankB = b.isFlagship ? 0 : b.featured ? 1 : 2;
    if (rankA !== rankB) return rankA - rankB;
    return a._orderIndex - b._orderIndex;
  });

  cachedProjects = records.map(({ _orderIndex: _ignored, ...project }) => project);
  return cachedProjects;
}

/**
 * Returns all 10 remaining projects sorted strictly by Chapter & index (01.1 -> 04.1)
 * for the Project Register and prev/next navigation.
 */
export function getProjectsByChapterOrder(): ProjectRecord[] {
  const all = getAllProjects();
  return [...all].sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
}

export function getFlagshipProjects(): ProjectRecord[] {
  const all = getAllProjects();
  return FLAGSHIP_SLUGS.map((slug) => all.find((p) => p.slug === slug)).filter(
    (p): p is ProjectRecord => Boolean(p)
  );
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}
