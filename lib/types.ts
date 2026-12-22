export interface Fact {
  value: string;
  label: string;
}

export interface Media {
  src: string;
  poster?: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  /** What it is, in a few words. Printed on the cartridge. */
  kind: string;
  year: string;
  /** One sentence for lists and the console screen. */
  line: string;
  summary: string;
  how: string[];
  /** Only figures that the project's own repo backs up. */
  facts: Fact[];
  factsNote?: string;
  stack: string[];
  repo: string;
  live?: string;
  media?: Media;
  credit?: string;
  /** Cartridge label colour. */
  color: string;
  sprite: string;
  tier: 'main' | 'archive';
}
