'use client';

import { useEffect, useRef } from 'react';

/** Two eyes that follow the pointer. */
export function Eyes() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const look = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || document.documentElement.hasAttribute('data-paused')) return;
      const r = el.getBoundingClientRect();
      const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
      el.style.setProperty('--x', `${Math.cos(a) * 15}px`);
      el.style.setProperty('--y', `${Math.sin(a) * 15}px`);
    };
    addEventListener('pointermove', look);
    return () => removeEventListener('pointermove', look);
  }, []);
  return (
    <svg ref={ref} className="eyes" viewBox="0 0 170 90" aria-hidden="true">
      {[42, 128].map((x) => <g key={x} className="blink"><circle cx={x} cy="45" r="40" fill="#fff" /><circle cx={x} cy="45" r="17" className="pupil" /></g>)}
    </svg>
  );
}
