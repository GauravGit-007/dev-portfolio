import { sprites } from '@/lib/data/sprites';

const fills: Record<string, string> = { '#': 'var(--px-dark, #17122e)', w: 'var(--px-light, #fff)', a: 'var(--px-accent, #ff4b3e)' };

export function Sprite({ name, className }: { name: string; className?: string }) {
  const rows = (sprites[name] ?? []).map((r) => (r.length === 6 ? r + r.split('').reverse().join('') : r));
  const width = Math.max(...rows.map((r) => r.length));
  return (
    <svg viewBox={`0 0 ${width} ${rows.length}`} className={className} shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        row.split('').map((c, x) => (fills[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" style={{ fill: fills[c] }} /> : null))
      )}
    </svg>
  );
}
