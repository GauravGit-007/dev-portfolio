'use client';

import { useEffect, useRef } from 'react';

/** A ball that rolls down a track through every [data-peg] section as you scroll, and sets each one off. */
export function Ball() {
  const svg = useRef<SVGSVGElement>(null);
  const track = useRef<SVGPathElement>(null);
  const ball = useRef<SVGGElement>(null);

  useEffect(() => {
    // Held here because a frame can still fire after the page has been taken away.
    const canvas = svg.current!, line = track.current!, dot = ball.current!;
    const host = canvas.parentElement!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let points: [number, number][] = [];
    let pegs: { el: Element; top: number }[] = [];
    let y = 0, spin = 0, frame = 0, width = 0;

    const xAt = (at: number) => {
      let i = points.findIndex((p) => p[1] > at);
      if (i === 0) return points[0][0];
      if (i < 0) return points[points.length - 1][0];
      const [ax, ay] = points[i - 1], [bx, by] = points[i];
      const t = (at - ay) / (by - ay);
      return ax + (bx - ax) * (t * t * (3 - 2 * t));
    };
    const target = () => Math.min(points[points.length - 1][1], scrollY + innerHeight * 0.52);

    const draw = () => {
      const x = xAt(y), lean = xAt(y + 6) - x;
      dot.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(spin + lean * 4).toFixed(1)})`);
      dot.removeAttribute('visibility'); // hidden until it knows where to be
      for (const p of pegs) if (y > p.top + 60) p.el.classList.add('hit');
    };
    const step = () => {
      const by = (target() - y) * 0.13;
      y += by; spin += by * 1.6;
      draw();
      frame = Math.abs(by) > 0.05 ? requestAnimationFrame(step) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(step); };

    const measure = () => {
      const base = host.getBoundingClientRect();
      width = base.width;
      const narrow = width < 860;
      const sections = Array.from(host.querySelectorAll('[data-peg]'));
      pegs = sections.map((el) => ({ el, top: el.getBoundingClientRect().top - base.top }));
      points = [[width * (narrow ? 0.9 : 0.8), 0]];
      sections.forEach((el, i) => {
        const r = el.getBoundingClientRect(), top = r.top - base.top;
        points.push([width * (narrow ? 0.95 : i % 2 ? 0.34 : 0.66), top], [width * (narrow ? 0.9 : 0.5), top + r.height / 2]);
      });
      const last = sections[sections.length - 1].getBoundingClientRect();
      points.push([width * (narrow ? 0.9 : 0.5), last.bottom - base.top - 30]);
      canvas.setAttribute('height', String(host.offsetHeight));
      let d = `M${points[0][0]} 0`;
      const end = points[points.length - 1][1];
      for (let at = 0; at <= end; at += 14) d += `L${xAt(at).toFixed(1)} ${at}`;
      line.setAttribute('d', d);
      if (calm) { y = target(); draw(); } else { draw(); wake(); }
    };

    const watch = new ResizeObserver(measure);
    watch.observe(host);
    measure();
    if (!calm) addEventListener('scroll', wake, { passive: true });
    return () => { watch.disconnect(); cancelAnimationFrame(frame); removeEventListener('scroll', wake); };
  }, []);

  return (
    <svg ref={svg} className="ball" width="100%" aria-hidden="true">
      <path ref={track} className="track-line" />
      <g ref={ball} visibility="hidden"><circle r="23" /><circle r="26.5" className="halo" /><path d="M-23 0a23 23 0 0 1 46 0z" /></g>
    </svg>
  );
}
