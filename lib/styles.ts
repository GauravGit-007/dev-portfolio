/** `glow` is the light at the far end of the wormhole, the first colour you see on arrival. `tunnel` colours the way there. */
export const styles = [
  { id: 'home', name: 'Return home', glow: '#f4f5f7', tunnel: '#6fb1ff' },
  { id: 'console', name: 'Console', glow: '#ffc821', tunnel: '#ffc821' },
  { id: 'road', name: 'Road trip', glow: '#8fd3e6', tunnel: '#4fd6c0' },
  { id: 'desktop', name: 'Desktop', glow: '#3f8ae0', tunnel: '#4f8cff' },
  { id: 'motion', name: 'In motion', glow: '#ff5436', tunnel: '#ff5436' },
] as const;

export type StyleId = (typeof styles)[number]['id'];

/** Where every visit starts: the Home universe. */
export const HOME: StyleId = 'home';

export const isStyle = (value: unknown): value is StyleId => styles.some((s) => s.id === value);

/** Where you can go from here: everywhere except where you are, with the way home last. */
export const waysOut = (current: StyleId) => [...styles.filter((s) => s.id !== HOME && s.id !== current), ...styles.filter((s) => s.id === HOME && s.id !== current)];

/** Pages live under /[style]/ on the server; visitors never see that part. */
export const publicPath = (path: string) => path.replace(new RegExp(`^/(${styles.map((s) => s.id).join('|')})(?=/|$)`), '') || '/';
