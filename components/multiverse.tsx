'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import * as sound from '@/lib/sound';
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

/** Is this the button, or the icon on the desktop design? */
const isHole = (target: EventTarget | null) =>
  target instanceof Element && !!target.closest('.switch summary, .icons .file')?.querySelector('.hole');

/**
 * Makes the black hole feel heavy. With a mouse, the hum grows as you get closer.
 * On a phone, it starts under your finger and lets go when you do.
 */
export function Presence() {
  useEffect(() => {
    let last = 0;
    const set = (amount: number) => { if (amount !== last) sound.near((last = amount)); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const button = document.querySelector('.switch summary');
      const target = button ?? document.querySelector('.icons .hole');
      if (!target) return;
      const r = target.getBoundingClientRect();
      const gap = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom));
      const reach = button ? 190 : 45; // on the desktop, other icons sit close to it
      set(Math.round(Math.max(0, 1 - gap / reach) * 20) / 20);
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !isHole(e.target)) return;
      set(1);
      sound.buzz([12, 45, 16, 40, 22, 35, 28, 30, 36, 25, 45, 20, 60]);
    };
    const release = (e: PointerEvent) => {
      sound.unlock();
      if (e.pointerType !== 'mouse') set(0);
    };
    // The corner button plays this itself, when its panel opens
    const click = (e: MouseEvent) => {
      sound.unlock(); // Safari only accepts a finished tap
      if (isHole(e.target) && !document.querySelector('.switch')) sound.open();
    };
    const leave = () => set(0);
    const root = document.documentElement;
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', press);
    addEventListener('pointerup', release);
    addEventListener('pointercancel', leave);
    addEventListener('click', click);
    addEventListener('keydown', sound.unlock);
    addEventListener('blur', leave);
    root.addEventListener('pointerleave', leave);
    return () => {
      leave();
      removeEventListener('pointermove', move);
      removeEventListener('pointerdown', press);
      removeEventListener('pointerup', release);
      removeEventListener('pointercancel', leave);
      removeEventListener('click', click);
      removeEventListener('keydown', sound.unlock);
      removeEventListener('blur', leave);
      root.removeEventListener('pointerleave', leave);
    };
  }, []);
  return null;
}

/** The four designs. Picking one pulls the page into the hole, then loads the new design. */
export function Worlds({ current }: { current: StyleId }) {
  const path = publicPath(usePathname());
  const [hole, setHole] = useState<{ x: number; y: number } | null>(null);

  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(sound.soundOn());
    // The back button can bring this page back exactly as it was left: covered.
    const back = (e: PageTransitionEvent) => { if (e.persisted) setHole(null); };
    addEventListener('pageshow', back);
    return () => removeEventListener('pageshow', back);
  }, []);

  const enter = (e: React.MouseEvent<HTMLAnchorElement>, id: StyleId) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-paused')) return;
    e.preventDefault();
    if (hole) return;
    const { href } = e.currentTarget;
    const r = e.currentTarget.getBoundingClientRect();
    setHole({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    sound.enter(id);
    setTimeout(() => location.assign(href), 1250);
  };

  return (
    <>
      <ul className="worlds">
        {styles.map((s) => (
          <li key={s.id}>
            <a href={`${path}?style=${s.id}`} className={`world t-${s.id}`} aria-current={s.id === current ? 'true' : undefined} onClick={(e) => enter(e, s.id)}><i />{s.name}</a>
          </li>
        ))}
      </ul>
      <button type="button" className="sound" aria-pressed={on} onClick={() => { sound.setSound(!on); setOn(!on); if (!on) sound.open(); }}>{on ? 'Sound is on' : 'Sound is off'}</button>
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
    <details className="switch" ref={box} onToggle={(e) => { if (e.currentTarget.open) sound.open(); }}>
      <summary><BlackHole />Enter the multiverse</summary>
      <div className="portal">
        <p>Change the portfolio’s design</p>
        <Worlds current={current} />
      </div>
    </details>
  );
}
