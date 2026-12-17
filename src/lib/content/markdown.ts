import { Marked } from 'marked';
import type { ProjectSectionAnchor } from './types';

export interface ParsedCaseStudyBody {
  summaryQuote: string;
  bodyHtml: string;
  sections: ProjectSectionAnchor[];
  mediaNotes: string;
  verificationNotes: string[];
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function slugifyHeading(text: string): string {
  return decodeHtmlEntities(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function stripMarkdownInline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\[VERIFY\]/gi, '')
    .replace(/\[ADD LINK\]/gi, 'Pending')
    .trim();
}

/**
 * Splits a project Markdown body into structured public case-study sections
 * and strips internal [VERIFY] notes so they never leak to public pages.
 */
export function parseProjectMarkdownBody(rawBody: string): ParsedCaseStudyBody {
  const lines = rawBody.replace(/\r\n/g, '\n').split('\n');

  let summaryQuote = '';
  const bodyLines: string[] = [];
  const verificationNotes: string[] = [];
  const mediaAssetNotes: string[] = [];

  let i = 0;

  // Skip leading blank lines, top `# Title`, and opening `> Quote`
  while (i < lines.length) {
    const line = lines[i].trim();
    if (line === '') {
      i++;
      continue;
    }
    if (line.startsWith('# ') && !line.startsWith('## ')) {
      i++;
      continue;
    }
    if (line.startsWith('> ')) {
      const quoteParts: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteParts.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      summaryQuote = quoteParts.join(' ').trim();
      continue;
    }
    break;
  }

  let currentSection = '';
  for (; i < lines.length; i++) {
    const line = lines[i];
    const h2Match = line.match(/^##\s+(.+)$/);

    if (h2Match) {
      currentSection = h2Match[1].trim();
      if (/^notes\s*\/\s*verification/i.test(currentSection)) {
        continue;
      }
      if (/^links\s*&\s*media/i.test(currentSection)) {
        continue;
      }
      bodyLines.push(line);
      continue;
    }

    if (/^notes\s*\/\s*verification/i.test(currentSection)) {
      const bullet = line.trim().replace(/^[-*]\s+/, '');
      if (bullet) {
        verificationNotes.push(bullet);
      }
      continue;
    }

    if (/^links\s*&\s*media/i.test(currentSection)) {
      const trimmed = line.trim();
      if (/^-\s*Assets\s*\/\s*Screenshots/i.test(trimmed)) {
        mediaAssetNotes.push(
          stripMarkdownInline(trimmed.replace(/^-\s*Assets\s*\/\s*Screenshots[^:]*:\s*/i, ''))
        );
      }
      continue;
    }

    // Remove inline [VERIFY] tokens from public prose if any appear in body text
    bodyLines.push(line.replace(/\s*\[VERIFY\]/gi, ''));
  }

  const renderer = new Marked({
    gfm: true,
    breaks: false,
  });

  const rawHtml = renderer.parse(bodyLines.join('\n')) as string;

  // Deterministic post-processing:
  // 1) Add id attributes to <h2> and collect margin-rail anchors
  // 2) Wrap <table>...</table> in <div class="table-wrap">...</div>
  const sections: ProjectSectionAnchor[] = [];
  let sectionIdx = 0;

  const htmlWithIds = rawHtml.replace(/<h2>([\s\S]*?)<\/h2>/g, (_match, inner: string) => {
    sectionIdx += 1;
    const plainTitle = decodeHtmlEntities(inner.replace(/<[^>]+>/g, '').trim());
    const id = slugifyHeading(plainTitle) || `section-${sectionIdx}`;
    const num = String(sectionIdx).padStart(2, '0');
    sections.push({
      id,
      number: num,
      title: plainTitle,
    });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  const bodyHtml = htmlWithIds
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');

  return {
    summaryQuote,
    bodyHtml,
    sections,
    mediaNotes: mediaAssetNotes.join(' '),
    verificationNotes,
  };
}
