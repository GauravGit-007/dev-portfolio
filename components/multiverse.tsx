'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { publicPath, StyleId, styles } from '@/lib/styles';

/** A black hole with matter flowing around it. */
export const BlackHole = () => (
  <svg className="hole" viewBox="0 0 64 54" aria-hidden="true">
    <circle className="ripple" cx="32" cy="27" r="17" />
    <circle cx="32" cy="27" r="18" fill="#ff7a1f" /><circle cx="32" cy="27" r="16.500" fill="#ffd58a" /><circle cx="32" cy="27" r="14.500" fill="#050308" />
    <g transform="rotate(-16 32 27)">
      <path className="disk" d="M17.500 24.500C8 25 3 26.500 3 28.500 3 32 16 35 32 35s29-3 29-6.500c0-2-5-3.500-14.500-4" />
      <path className="flow" d="M17.500 24.500C8 25 3 26.500 3 28.500 3 32 16 35 32 35s29-3 29-6.500c0-2-5-3.500-14.500-4" />
    </g>
  </svg>
);

/** The four designs. Picking one pulls the page into the hole, then loads the new design. */
export function Worlds({ current }: { current: StyleId }) {
  const path = publicPath(usePathname());
  const [hole, setHole] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    // The back button can bring this page back exactly as it was left: covered.
    const back = (e: PageTransitionEvent) => { if (e.persisted) setHole(null); };
    addEventListener('pageshow', back);
    return () => removeEventListener('pageshow', back);
  }, []);

  const enter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-paused')) return;
    e.preventDefault();
    if (hole) return;
    const { href } = e.currentTarget;
    const r = e.currentTarget.getBoundingClientRect();
    setHole({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    setTimeout(() => location.assign(href), 850);
  };

  return (
    <>
      <ul className="worlds">
        {styles.map((s) => (
          <li key={s.id}>
            <a href={`${path}?style=${s.id}`} className={`world t-${s.id}`} aria-current={s.id === current ? 'true' : undefined} onClick={enter}><i />{s.name}</a>
          </li>
        ))}
      </ul>
      {hole && createPortal(<div className="wormhole" style={{ '--x': `${hole.x}px`, '--y': `${hole.y}px` } as React.CSSProperties} aria-hidden="true"><i /></div>, document.body)}
    </>
  );
}

/** The button in the corner of every page. */
export function Multiverse({ current }: { current: StyleId }) {
  const box = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = box.current!;
    const away = (e: PointerEvent) => { if (!el.contains(e.target as Node)) el.open = false; };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !el.open) return;
      el.open = false;
      el.querySelector('summary')!.focus();
    };
    addEventListener('pointerdown', away);
    addEventListener('keydown', key);
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', key); };
  }, []);

  return (
    <details className="switch" ref={box}>
      <summary><BlackHole />Enter the multiverse</summary>
      <div className="portal">
        <p>Change the portfolio’s design</p>
        <Worlds current={current} />
      </div>
    </details>
  );
}
