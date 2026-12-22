export const styles = [
  { id: 'console', name: 'Console' },
  { id: 'road', name: 'Road trip' },
  { id: 'gazette', name: 'Newspaper' },
  { id: 'atlas', name: 'Star map' },
] as const;

export type StyleId = (typeof styles)[number]['id'];

export const isStyle = (value: unknown): value is StyleId => styles.some((s) => s.id === value);

/** Pages live under /[style]/ on the server; visitors never see that part. */
export const publicPath = (path: string) => path.replace(new RegExp(`^/(${styles.map((s) => s.id).join('|')})(?=/|$)`), '') || '/';
