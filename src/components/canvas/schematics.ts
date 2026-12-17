import rawSchematics from './schematics.json';

export type StrokeRole = 'ink' | 'muted' | 'accent';

export interface SchematicStroke {
  role: StrokeRole;
  points: [number, number][];
}

export interface ProjectSchematic {
  code: string;
  label: string;
  caption: string;
  strokes: SchematicStroke[];
}

export const SCHEMATICS = rawSchematics as unknown as Record<string, ProjectSchematic>;

export function getSchematic(slug: string): ProjectSchematic {
  return SCHEMATICS[slug] ?? SCHEMATICS['gridsentry-ai'];
}

export function strokeToSvgPath(points: [number, number][]): string {
  if (points.length === 0) return '';
  return points
    .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x} ${y}`)
    .join(' ');
}
