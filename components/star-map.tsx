'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { constellations } from '@/lib/data/constellations';
import { getProject } from '@/lib/data/projects';

const polar = (angle: number, radius: number) => {
  const a = (angle * Math.PI) / 180;
  return { x: +(Math.cos(a) * radius).toFixed(1), y: +(Math.sin(a) * radius).toFixed(1) };
};
const noise = (n: number) => { const s = Math.sin(n * 91.7) * 9301.3; return s - Math.floor(s); };

const shape = [[-34, 385], [-12, 245], [12, 390], [33, 215]];
const groups = constellations.map((c, g) => ({
  ...c,
  stars: c.slugs.map((slug, i) => ({ project: getProject(slug)!, ...polar(g * 90 - 45 + shape[i][0], shape[i][1]) })),
}));
const dust = Array.from({ length: 230 }, (_, i) => ({ ...polar(noise(i) * 360, 40 + Math.sqrt(noise(i + 400)) * 425), r: +(0.7 + noise(i + 800) * 1.7).toFixed(1) }));
const ticks = Array.from({ length: 72 }, (_, i) => ({ a: polar(i * 5, 478), b: polar(i * 5, i % 6 ? 487 : 496) }));

export function StarMap() {
  const router = useRouter();
  const [turn, setTurn] = useState(0);
  const [picked, setPicked] = useState(groups[0].stars[0].project);
  const svg = useRef<SVGSVGElement>(null);
  const held = useRef(false);
  const drag = useRef<{ angle: number; moved: number } | null>(null);

  // The sky turns slowly until someone reaches for it.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const dt = Math.min(60, now - last);
      last = now;
      if (!held.current) setTurn((t) => (t + dt * 0.0012) % 360);
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const angleAt = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const angle = angleAt(e);
    const by = ((angle - drag.current.angle + 540) % 360) - 180;
    drag.current = { angle, moved: drag.current.moved + Math.abs(by) };
    setTurn((t) => t + by);
  };

  return (
    <div className="starmap" onPointerEnter={() => (held.current = true)} onPointerLeave={() => (held.current = false)}
      onFocus={() => (held.current = true)} onBlur={() => (held.current = false)}>
      <svg ref={svg} viewBox="-500 -500 1000 1000" role="group" aria-label="Star map of projects. Drag to turn it."
        onPointerDown={(e) => (drag.current = { angle: angleAt(e), moved: 0 })} onPointerMove={onMove}
        onPointerUp={() => setTimeout(() => (drag.current = null))} onPointerCancel={() => (drag.current = null)}>
        <circle r="498" className="rim" />
        <circle r="470" className="disc" />
        {[155, 310].map((r) => <circle key={r} r={r} className="ring" />)}
        <g transform={`rotate(${turn.toFixed(3)})`}>
          {[0, 45, 90, 135].map((a) => { const p = polar(a, 470); return <line key={a} x1={-p.x} y1={-p.y} x2={p.x} y2={p.y} className="ring" />; })}
          {ticks.map((t, i) => <line key={i} x1={t.a.x} y1={t.a.y} x2={t.b.x} y2={t.b.y} className="tick" />)}
          {dust.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} className="dust" />)}
          {groups.map((g) => <polyline key={g.name} points={g.stars.map((s) => `${s.x},${s.y}`).join(' ')} className="join" />)}
          {groups.flatMap((g) => g.stars).map(({ project, x, y }) => {
            const on = project === picked;
            const big = project.tier === 'main';
            return (
              <a key={project.slug} href={`/projects/${project.slug}`} className={on ? 'star on' : 'star'} aria-label={`${project.name}: ${project.line}`}
                draggable={false} onPointerEnter={() => setPicked(project)} onFocus={() => setPicked(project)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  if ((drag.current?.moved ?? 0) < 3) router.push(`/projects/${project.slug}`);
                }}>
                <g transform={`translate(${x} ${y}) rotate(${(-turn).toFixed(3)})`}>
                  <circle r="40" fill="transparent" />
                  <path d="M0-22 4-4 22 0 4 4 0 22-4 4-22 0-4-4Z" transform={`scale(${big ? 1.15 : 0.75})`} />
                  <text y="45">{project.name}</text>
                </g>
              </a>
            );
          })}
        </g>
      </svg>
      <div className="starcard" aria-live="polite">
        <strong>{picked.name}</strong>
        <p>{picked.line}</p>
        <Link href={`/projects/${picked.slug}`}>Open {picked.name}</Link>
      </div>
    </div>
  );
}
