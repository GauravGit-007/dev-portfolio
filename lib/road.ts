import { notes } from './data/notes';
import { posts } from './data/posts';
import { projects } from './data/projects';

export interface Stop {
  path: string;
  name: string;
  x: number;
}

/** Every page is a place on one long road, in this order. */
export const stops: Stop[] = (() => {
  let x = 0;
  const at = (path: string, name: string, gap: number) => ({ path, name, x: (x += gap) });
  return [
    at('/', 'Home', 0),
    at('/projects', 'Projects', 1500),
    ...projects.map((p) => at(`/projects/${p.slug}`, p.name, 420)),
    at('/experience', 'Experience', 1100),
    at('/blog', 'Notes', 1300),
    ...notes.map((n) => at(`/blog/${n.slug}`, n.name, 420)),
    ...posts.map((p) => at(`/blog/${p.slug}`, 'Note', 420)),
    at('/contact', 'Contact', 1300),
  ];
})();

export const roadEnd = stops[stops.length - 1].x;
export const findStop = (path: string) => stops.find((s) => s.path === path) ?? stops[0];
