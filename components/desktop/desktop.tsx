'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getProject } from '@/lib/data/projects';
import { publicPath } from '@/lib/styles';
import { Headline } from '../headline';
import { BlackHole } from '../multiverse';
import { getApp } from './apps';
import { Folder, Icon, Wallpaper } from './icons';

interface Win {
  id: string;
  /** Distance from the automatic position, in pixels. */
  x: number;
  y: number;
  slot: number;
  small: boolean;
  full: boolean;
}

const favourites = ['sharingan', 'medusa', 'daredevil', 'pookie-boy-advance', 'turboquant', 'bharat-samvidhan-ai'].map((s) => getProject(s)!);
const system = [
  { id: 'app:about', label: 'About me', icon: <Icon name="person" /> },
  { id: '/projects', label: 'Projects', icon: <Folder /> },
  { id: '/experience', label: 'Experience', icon: <Icon name="work" /> },
  { id: '/blog', label: 'Notes', icon: <Folder color="#8fc7ff" /> },
  { id: '/contact', label: 'Mail', icon: <Icon name="mail" /> },
  { id: 'app:terminal', label: 'Terminal', icon: <Icon name="terminal" /> },
  { id: 'app:display', label: 'Enter the multiverse', icon: <span className="ico"><BlackHole /></span> },
];

/** Phones, upright or sideways, show one full-screen window at a time. Matches the query in desktop.css. */
const onPhone = () => matchMedia('(max-width: 720px), (max-height: 500px)').matches;
const isPage = (id: string) => id.startsWith('/');
const make = (id: string, slot: number): Win => ({ id, x: 0, y: 0, slot, small: false, full: false });

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 5000);
    return () => clearInterval(timer);
  }, []);
  return <time className="clock">{now && <>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}<br />{now.toLocaleDateString()}</>}</time>;
}

export function Desktop() {
  const path = publicPath(usePathname());
  const router = useRouter();
  // Last in the list is on top.
  const [wins, setWins] = useState<Win[]>(() => [make(path === '/' ? 'app:about' : path, 0)]);
  const [menu, setMenu] = useState(false);
  const slots = useRef(1);
  const drag = useRef<{ id: string; px: number; py: number; x: number; y: number } | null>(null);
  const first = useRef(true);

  const raise = useCallback((id: string) => {
    setMenu(false);
    setWins((all) => {
      const known = all.find((w) => w.id === id);
      return [...all.filter((w) => w.id !== id), known ? { ...known, small: false } : make(id, slots.current++ % 6)];
    });
  }, []);

  const open = useCallback((id: string) => {
    raise(id);
    if (isPage(id)) router.push(id);
  }, [raise, router]);

  // Links and the back button change the address; the matching window comes forward.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      // A phone shows one thing at a time, so start with the folders.
      if (path === '/' && onPhone()) setWins((all) => all.map((w) => ({ ...w, small: true })));
      return;
    }
    if (path === '/') setWins((all) => all.map((w) => (isPage(w.id) ? { ...w, small: true } : w)));
    else raise(path);
  }, [path, raise]);

  const top = [...wins].reverse().find((w) => !w.small);
  const change = (id: string, next: Partial<Win>) => setWins((all) => all.map((w) => (w.id === id ? { ...w, ...next } : w)));

  /** After a window goes away, the address follows the one now on top. */
  const follow = (gone: string) => {
    const next = [...wins].reverse().find((w) => w.id !== gone && !w.small);
    if (isPage(gone)) router.push(next && isPage(next.id) ? next.id : '/');
  };
  const close = (id: string) => { setWins((all) => all.filter((w) => w.id !== id)); follow(id); };
  const minimise = (id: string) => { change(id, { small: true }); follow(id); };
  const focus = (id: string) => {
    if (id === top?.id) return;
    raise(id);
    if (isPage(id)) router.replace(id);
  };

  const onDown = (e: React.PointerEvent, w: Win) => {
    if ((e.target as Element).closest('button') || w.full || onPhone()) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: w.id, px: e.clientX, py: e.clientY, x: w.x, y: w.y };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const bar = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const w = wins.find((x) => x.id === d.id)!;
    const homeX = bar.left - w.x, homeY = bar.top - w.y;
    change(d.id, {
      x: Math.min(innerWidth - 90 - homeX, Math.max(90 - bar.width - homeX, d.x + e.clientX - d.px)),
      y: Math.min(innerHeight - 100 - homeY, Math.max(-homeY, d.y + e.clientY - d.py)),
    });
  };

  const shortcut = (id: string, label: string, icon: JSX.Element) =>
    isPage(id) ? (
      <Link key={id} href={id} className="file" onClick={() => raise(id)}>{icon}<span>{label}</span></Link>
    ) : (
      <button key={id} type="button" className="file" onClick={() => open(id)}>{icon}<span>{label}</span></button>
    );

  return (
    <div className="os" onKeyDown={(e) => e.key === 'Escape' && setMenu(false)}>
      <Wallpaper />
      <nav className="icons" aria-label="Desktop">
        {system.map((s) => shortcut(s.id, s.label, s.icon))}
        <a href="/resume.pdf" className="file"><Icon name="pdf" /><span>Resume</span></a>
        {favourites.map((p) => shortcut(`/projects/${p.slug}`, p.name, <Folder color={p.color} sprite={p.sprite} />))}
      </nav>

      <div className="widget"><Headline /></div>
      <main>
        {wins.map((w) => {
          const app = getApp(w.id, open);
          const [width, height] = app.size;
          return (
            <section key={w.id} className={`win${w === top ? ' top' : ''}${w.full ? ' full' : ''}`} hidden={w.small} aria-label={app.title}
              style={{ '--w': `${width}px`, '--h': `${height}px`, '--slot': w.slot, translate: w.full ? undefined : `${w.x}px ${w.y}px` } as React.CSSProperties}
              onPointerDownCapture={(e) => !(e.target as Element).closest('a, button') && focus(w.id)}>
              <div className="bar" onPointerDown={(e) => onDown(e, w)} onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}
                onDoubleClick={() => change(w.id, { full: !w.full })}>
                {app.icon}<span>{app.title}</span>
                <button type="button" aria-label={`Minimise ${app.title}`} onClick={() => minimise(w.id)}><svg viewBox="0 0 12 12"><path d="M1 9h10" /></svg></button>
                <button type="button" className="widen" aria-label={`${w.full ? 'Restore' : 'Maximise'} ${app.title}`} onClick={() => change(w.id, { full: !w.full })}><svg viewBox="0 0 12 12"><path d="M1.500 1.500h9v9h-9z" /></svg></button>
                <button type="button" className="shut" aria-label={`Close ${app.title}`} onClick={() => close(w.id)}><svg viewBox="0 0 12 12"><path d="m1.500 1.500 9 9m0-9-9 9" /></svg></button>
              </div>
              <div className="pane" tabIndex={-1}>{app.body}</div>
            </section>
          );
        })}
      </main>

      {menu && (
        <div className="start">
          <div className="files">{system.map((s) => shortcut(s.id, s.label, s.icon))}</div>
          <h2>Project folders</h2>
          <div className="files">{favourites.map((p) => shortcut(`/projects/${p.slug}`, p.name, <Folder color={p.color} sprite={p.sprite} />))}</div>
        </div>
      )}

      <div className="taskbar">
        <button type="button" className="go" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>Start</button>
        <div className="tasks">
          {[...wins].sort((a, b) => a.slot - b.slot).map((w) => {
            const app = getApp(w.id, open);
            return <button key={w.id} type="button" aria-pressed={w === top} title={app.title} onClick={() => (w === top ? minimise(w.id) : open(w.id))}>{app.icon}<span>{app.title}</span></button>;
          })}
        </div>
        <Clock />
      </div>
      <div className="boot" aria-hidden="true"><span>Gaurav OS</span><i /></div>
    </div>
  );
}
