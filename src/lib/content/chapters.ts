import type { ChapterId, ChapterMeta } from './types';

export const CHAPTERS: readonly ChapterMeta[] = [
  {
    id: '01',
    title: 'Decision & Retrieval Systems',
    shortTitle: 'Decision & Retrieval',
    description: 'Streaming telemetry, clinical citation-grounded RAG, and quantitative ML pipelines.',
    slugs: [
      'gridsentry-ai',
      'diabetes-food-safety-navigator',
      'ai-investment-advisory-system',
    ],
  },
  {
    id: '02',
    title: 'Scientific ML & Computer Vision',
    shortTitle: 'Scientific ML & CV',
    description: 'Neural operators for aerodynamics, remote sensing ensembles, and multi-stage vision pipelines.',
    slugs: [
      'aether-aerodynamic-surrogate',
      'aerial-scene-classification',
      'cv-multi-stage-recognition',
    ],
  },
  {
    id: '03',
    title: 'Systems & Signals',
    shortTitle: 'Systems & Signals',
    description: 'Kernel-level OS primitives, bio-signal HCI, and from-scratch DSP.',
    slugs: [
      'fos-operating-system',
      'eog-eye-tracker',
      'signal-processing-framework',
    ],
  },
  {
    id: '04',
    title: 'Interactive & Web',
    shortTitle: 'Interactive & Web',
    description: 'Responsive web architecture and blueprint-style layout systems.',
    slugs: [
      'stormy-pools-construction',
    ],
  },
] as const;

export const FLAGSHIP_SLUGS: readonly string[] = [
  'gridsentry-ai',
  'diabetes-food-safety-navigator',
  'aether-aerodynamic-surrogate',
];

export function resolveChapterForSlug(slug: string): {
  chapterId: ChapterId;
  chapterTitle: string;
  code: string;
  orderIndex: number;
} {
  let runningIndex = 0;
  for (const chapter of CHAPTERS) {
    const idx = chapter.slugs.indexOf(slug);
    if (idx !== -1) {
      return {
        chapterId: chapter.id,
        chapterTitle: chapter.title,
        code: `${chapter.id}.${idx + 1}`,
        orderIndex: runningIndex + idx,
      };
    }
    runningIndex += chapter.slugs.length;
  }

  return {
    chapterId: '04',
    chapterTitle: 'Interactive & Web',
    code: '04.9',
    orderIndex: 999,
  };
}
