'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import * as sound from '@/lib/sound';
import { blackHole, FALL } from '@/lib/black-hole';
import { publicPath, StyleId, waysOut } from '@/lib/styles';

type Way = ReturnType<typeof waysOut>[number];

/** The black hole on the button: a still from the real one in lib/black-hole.ts. */
export const BlackHole = () => (
  <span className="hole" aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/black-hole.webp" alt="" width="192" height="192" draggable={false} />
  </span>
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

/** The page tumbles into the hole, the camera dives after it, and the new design loads at the far end. */
function fall(href: string, way: Way) {
  const root = document.documentElement, body = document.body;
  const space = blackHole();
  // Only the part of the page on screen falls in
  const top = -body.getBoundingClientRect().top;
  body.style.setProperty('--top', `${top}px`);
  body.style.setProperty('--end', `${Math.max(0, body.offsetHeight - top - innerHeight)}px`);
  body.style.setProperty('--middle', `${top + innerHeight / 2}px`);
  root.style.setProperty('--glow', way.glow);
  root.classList.add('falling');
  if (space) root.append(space.canvas);

  let frame = 0, gone = false;
  const start = performance.now();
  const hold = (e: Event) => e.preventDefault();
  const land = () => {
    if (gone) return;
    gone = true;
    location.assign(href);
  };
  const skip = () => { if (performance.now() - start > 400) land(); };
  const step = () => {
    const seconds = (performance.now() - start) / 1000;
    if (space?.draw(Math.min(seconds, FALL), way.glow, way.tunnel)) root.classList.add('seen');
    if (seconds >= FALL) land();
    frame = requestAnimationFrame(step);
  };
  const timer = setTimeout(land, FALL * 1000 + 400); // in case frames stop coming
  addEventListener('wheel', hold, { passive: false });
  addEventListener('touchmove', hold, { passive: false });
  addEventListener('pointerdown', skip);
  addEventListener('keydown', skip);
  step();

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    removeEventListener('wheel', hold);
    removeEventListener('touchmove', hold);
    removeEventListener('pointerdown', skip);
    removeEventListener('keydown', skip);
    root.classList.remove('falling', 'seen');
    space?.canvas.remove();
  };
}

/** The ways out of this design. On a jump, the page falls into the black hole first. */
export function Worlds({ current, ready = true }: { current: StyleId; ready?: boolean }) {
  const path = publicPath(usePathname());
  const undo = useRef<(() => void) | null>(null);
  const [on, setOn] = useState(true);

  useEffect(() => {
    setOn(sound.soundOn());
    // The back button can bring this page back exactly as it was left: fallen in.
    const back = (e: PageTransitionEvent) => { if (e.persisted) { undo.current?.(); undo.current = null; } };
    addEventListener('pageshow', back);
    return () => removeEventListener('pageshow', back);
  }, []);

  // Get the black hole ready while the visitor is still choosing
  useEffect(() => { if (ready && !matchMedia('(prefers-reduced-motion: reduce)').matches) blackHole(); }, [ready]);

  const enter = (e: React.MouseEvent<HTMLAnchorElement>, way: Way) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-paused')) return;
    e.preventDefault();
    if (undo.current) return;
    sound.enter(way.id);
    undo.current = fall(e.currentTarget.href, way);
  };

  return (
    <>
      <ul className="worlds">
        {waysOut(current).map((s) => (
          <li key={s.id}><a href={`${path}?style=${s.id}`} className={`world t-${s.id}`} onClick={(e) => enter(e, s)}><i />{s.name}</a></li>
        ))}
      </ul>
      <button type="button" className="sound" aria-pressed={on} onClick={() => { sound.setSound(!on); setOn(!on); if (!on) sound.open(); }}>{on ? 'Sound is on' : 'Sound is off'}</button>
    </>
  );
}

/** The button in the corner of every page. */
export function Multiverse({ current }: { current: StyleId }) {
  const box = useRef<HTMLDetailsElement>(null);
  const [opened, setOpened] = useState(false);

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
    <details className="switch" ref={box} onToggle={(e) => { if (e.currentTarget.open) { sound.open(); setOpened(true); } }}>
      <summary><BlackHole />Enter the multiverse</summary>
      <div className="portal">
        <p>Change the portfolio’s design</p>
        <Worlds current={current} ready={opened} />
      </div>
    </details>
  );
}
