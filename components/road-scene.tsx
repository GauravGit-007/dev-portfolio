'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { findStop, roadEnd, stops } from '@/lib/road';
import { publicPath } from '@/lib/styles';

const STRIP = 300; // scene height on inner pages

type Rgb = [number, number, number];
const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;

// The day passes along the road: morning at Home, night at Contact.
// sky top, sky bottom, far hills, middle hills, near hills, grass
const day = [
  ['#7fcfe6', '#fdf0cf', '#a9d8d0', '#6bb8a4', '#3b9280', '#1f6d60'],
  ['#4db4e8', '#d6f1f5', '#9fd2dd', '#58ae9c', '#2f8a6d', '#1b6650'],
  ['#f58a5c', '#ffdf9c', '#dd8f85', '#a9617a', '#6d4470', '#43305c'],
  ['#5a4a9c', '#f39a94', '#8a64a4', '#5f4a8c', '#403572', '#2a2456'],
  ['#0e1540', '#3a4a8c', '#2b3a78', '#212d63', '#18214f', '#10173a'],
].map((row) => row.map(rgb));

function dayColours(p: number) {
  const at = Math.min(0.9999, Math.max(0, p)) * (day.length - 1);
  const i = Math.floor(at);
  return day[i].map((c, k) => `rgb(${c.map((v, n) => Math.round(v + (day[i + 1][k][n] - v) * (at - i))).join()})`);
}

const wave = (x: number) => Math.sin(x / 310) * 0.62 + Math.sin(x / 127 + 1) * 0.2;
const noise = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); };
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

function drawCar(c: CanvasRenderingContext2D, spin: number, lights: boolean) {
  // A Delhi Ambassador taxi, facing right, 170 wide, wheels on y = 0.
  if (lights) {
    const beam = c.createLinearGradient(84, 0, 330, 0);
    beam.addColorStop(0, 'rgba(255,240,170,.6)');
    beam.addColorStop(1, 'rgba(255,240,170,0)');
    c.fillStyle = beam;
    c.beginPath(); c.moveTo(82, -36); c.lineTo(330, -62); c.lineTo(330, 6); c.lineTo(82, -28); c.fill();
  }
  c.fillStyle = 'rgba(0,0,0,.25)';
  c.beginPath(); c.ellipse(0, 2, 92, 6, 0, 0, 7); c.fill();
  // roof
  c.fillStyle = '#ffc821';
  c.beginPath(); c.moveTo(-52, -50); c.bezierCurveTo(-46, -84, -28, -90, -2, -90); c.bezierCurveTo(24, -90, 34, -78, 44, -50); c.fill();
  // windows
  c.fillStyle = '#cfeef5';
  c.beginPath(); c.moveTo(-43, -52); c.bezierCurveTo(-38, -76, -28, -81, -7, -81); c.lineTo(-7, -52); c.fill();
  c.beginPath(); c.moveTo(-1, -81); c.bezierCurveTo(18, -81, 26, -72, 34, -52); c.lineTo(-1, -52); c.fill();
  // driver
  c.fillStyle = '#4a2c20';
  c.beginPath(); c.arc(13, -64, 8, 0, 7); c.fill();
  c.fillRect(5, -58, 16, 7);
  // body
  c.fillStyle = '#1d1d24';
  c.beginPath(); c.moveTo(-84, -20); c.bezierCurveTo(-90, -46, -74, -53, -50, -54); c.lineTo(42, -54);
  c.bezierCurveTo(68, -52, 84, -46, 86, -28); c.lineTo(86, -15); c.lineTo(-84, -15); c.fill();
  c.fillStyle = '#ffc821'; c.fillRect(-83, -34, 166, 4);
  c.fillStyle = '#4a4a55'; c.fillRect(-7, -52, 2, 34); c.fillRect(8, -44, 10, 3); c.fillRect(-26, -44, 10, 3);
  c.fillStyle = '#d5d8de'; c.fillRect(-92, -21, 184, 6);
  c.fillStyle = '#fff3b8'; c.beginPath(); c.arc(80, -38, 7, 0, 7); c.fill();
  c.fillStyle = '#e8482f'; c.fillRect(-87, -42, 6, 9);
  // roof sign
  c.fillStyle = '#fff'; c.fillRect(-18, -99, 32, 10);
  c.fillStyle = '#1d1d24'; c.font = '800 8px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TAXI', -2, -93.500);
  // wheels
  for (const x of [-52, 52]) {
    c.save(); c.translate(x, -15);
    c.fillStyle = '#0c0c10'; c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fill();
    c.fillStyle = '#d5d8de'; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
    c.rotate(spin); c.fillStyle = '#1d1d24'; c.fillRect(-8, -1.5, 16, 3); c.fillRect(-1.5, -8, 3, 16);
    c.restore();
  }
}

export function RoadScene() {
  const path = publicPath(usePathname());
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const arrive = useRef<(path: string) => void>(() => {});

  useEffect(() => {
    const el = box.current!;
    const cv = canvas.current!;
    const c = cv.getContext('2d')!;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const font = getComputedStyle(document.documentElement).getPropertyValue('--font-road') || 'sans-serif';

    let w = 0, vh = 0, frame = 0, last = 0;
    let x = findStop(publicPath(location.pathname)).x;
    let height = 0, spin = 0, facing = 1;
    let glide: { from: number; to: number; start: number; ms: number; done?: () => void } | null = null;
    let cover = false; // the scene fills the window while driving

    const restHeight = () => {
      const hero = document.querySelector<HTMLElement>('[data-scene-fit]');
      return hero ? hero.getBoundingClientRect().bottom + scrollY : STRIP;
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      w = document.documentElement.clientWidth;
      vh = Math.max(innerHeight, restHeight());
      cv.width = w * ratio; cv.height = vh * ratio;
      cv.style.width = `${w}px`; cv.style.height = `${vh}px`;
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!cover) height = restHeight();
      paint(performance.now());
    };

    const hills = (shift: number, base: number, amp: number, size: number, colour: string, bottom: number) => {
      c.fillStyle = colour;
      c.beginPath(); c.moveTo(0, bottom);
      for (let sx = 0; sx <= w + 12; sx += 12) c.lineTo(sx, base - amp * (Math.sin((sx + shift) / size) + 0.45 * Math.sin((sx + shift) / (size * 0.43) + 2)));
      c.lineTo(w, bottom); c.fill();
    };

    function paint(now: number) {
      const h = height;
      const p = x / roadEnd;
      const [top, low, far, mid, near, grass] = dayColours(p);
      const small = w < 700;
      const scale = small ? 0.72 : 1;
      const carX = small ? w * 0.4 : w * 0.46;
      const amp = Math.min(34, h * 0.06);
      const ground = h - Math.max(54, h * 0.11);
      const left = x - carX;
      const roadY = (wx: number) => ground - wave(wx) * amp;

      const sky = c.createLinearGradient(0, 0, 0, ground);
      sky.addColorStop(0, top); sky.addColorStop(1, low);
      c.fillStyle = sky; c.fillRect(0, 0, w, h);

      if (p > 0.72) {
        c.fillStyle = `rgba(255,255,255,${Math.min(1, (p - 0.72) * 5)})`;
        for (let i = 0; i < 70; i++) c.fillRect(noise(i) * w, noise(i + 99) * ground * 0.7, noise(i + 7) > 0.8 ? 3 : 2, 2);
      }
      // one sun (then moon), sinking and rising along the way
      const night = p > 0.86;
      c.fillStyle = night ? '#f2f0dc' : p > 0.35 ? '#fff0b8' : '#fff8dc';
      c.beginPath(); c.arc(w * 0.8, night ? h * 0.36 : ground - 40 - h * 0.36 * Math.cos(Math.min(1, p / 0.8) * 1.5), Math.min(50, h * 0.12), 0, 7); c.fill();

      c.fillStyle = 'rgba(255,255,255,.55)';
      for (let i = 0; i < 6; i++) {
        const span = w + 400;
        const cx = ((((noise(i + 3) * span + i * 260 - x * 0.05 - now * 0.006) % span) + span) % span) - 200;
        const cy = 90 + noise(i + 20) * h * 0.3;
        c.beginPath();
        for (const [dx, dy, rx, ry] of [[0, 0, 62, 13], [18, -12, 32, 16], [-20, -7, 24, 12]]) { c.moveTo(cx + dx + rx, cy + dy); c.ellipse(cx + dx, cy + dy, rx, ry, 0, 0, Math.PI * 2); }
        c.fill();
      }

      hills(x * 0.1, ground - h * 0.13, h * 0.075, 210, far, h);
      hills(x * 0.24 + 500, ground - h * 0.07, h * 0.055, 160, mid, h);
      hills(x * 0.5 + 900, ground - h * 0.015, h * 0.04, 125, near, h);

      // trees beside the road
      const step = 150;
      for (let i = Math.floor((left - 100) / step); i * step < left + w + 100; i++) {
        if (noise(i) < 0.35) continue;
        const wx = i * step + noise(i + 5) * 90;
        const size = (0.7 + noise(i + 9) * 0.6) * scale;
        const sx = wx - left, sy = roadY(wx) - 6;
        c.fillStyle = grass; c.fillRect(sx - 3 * size, sy - 46 * size, 6 * size, 50 * size);
        c.beginPath();
        if (noise(i + 31) > 0.5) { c.moveTo(sx, sy - 118 * size); c.lineTo(sx + 27 * size, sy - 26 * size); c.lineTo(sx - 27 * size, sy - 26 * size); }
        else { c.ellipse(sx, sy - 66 * size, 29 * size, 34 * size, 0, 0, 7); }
        c.fill();
      }

      // road
      const band = (from: number, to: number, colour: string) => {
        c.fillStyle = colour; c.beginPath(); c.moveTo(0, roadY(left) + from);
        for (let sx = 0; sx <= w + 12; sx += 12) c.lineTo(sx, roadY(left + sx) + from);
        for (let sx = w + 12; sx >= 0; sx -= 12) c.lineTo(sx, Math.min(h, roadY(left + sx) + to));
        c.lineTo(0, Math.min(h, roadY(left) + to));
        c.fill();
      };
      band(-10, h, grass);
      band(-4, 26, '#33343f');
      c.strokeStyle = '#ffd95a'; c.lineWidth = 3; c.lineCap = 'butt';
      for (let i = Math.floor(left / 70); i * 70 < left + w; i++) {
        const a = i * 70;
        c.beginPath(); c.moveTo(a - left, roadY(a) + 11); c.lineTo(a + 34 - left, roadY(a + 34) + 11); c.stroke();
      }

      // a sign at every stop
      c.textAlign = 'center'; c.textBaseline = 'middle';
      for (const s of stops) {
        const wx = s.x + 185 * scale, sx = wx - left;
        if (s.path === '/' || sx < -200 || sx > w + 200) continue;
        const sy = roadY(wx) - 6;
        c.font = `800 ${19 * scale}px ${font}`;
        const half = c.measureText(s.name).width / 2 + 16 * scale;
        c.fillStyle = '#d5d8de'; c.fillRect(sx - 3, sy - 92 * scale, 6, 94 * scale);
        c.fillStyle = '#fff'; c.beginPath(); c.roundRect(sx - half - 3, sy - 122 * scale, half * 2 + 6, 44 * scale, 8); c.fill();
        c.fillStyle = '#0b6b4f'; c.beginPath(); c.roundRect(sx - half, sy - 119 * scale, half * 2, 38 * scale, 6); c.fill();
        c.fillStyle = '#fff'; c.fillText(s.name, sx, sy - 99 * scale);
      }

      const slope = Math.atan2(roadY(x + 50) - roadY(x - 50), 100);
      const bob = glide ? Math.sin(now / 38) * 1.3 : Math.sin(now / 160) * 0.5;
      c.save();
      c.translate(carX, roadY(x) + 10 + bob); c.rotate(slope); c.scale(facing * scale, scale);
      if (glide) {
        c.fillStyle = 'rgba(255,255,255,.4)';
        for (let i = 0; i < 5; i++) { const t = (now / 420 + i / 5) % 1; c.beginPath(); c.arc(-88 - t * 90, -10 - t * 22, 4 + t * 13, 0, 7); c.fill(); }
      }
      drawCar(c, spin, p > 0.66);
      c.restore();

      el.style.height = `${h}px`;
    }

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(50, now - last); last = now;
      if (glide) {
        const t = Math.min(1, Math.max(0, (now - glide.start) / glide.ms));
        const next = glide.from + (glide.to - glide.from) * ease(t);
        spin += Math.abs(next - x) / 17; x = next;
        if (t === 1) { const done = glide.done; glide = null; done?.(); }
      }
      const goal = cover ? innerHeight : restHeight();
      height += (goal - height) * (1 - Math.exp(-dt / 110));
      if (Math.abs(goal - height) < 0.6) {
        height = goal;
        if (!cover) el.classList.remove('driving');
      }
      if (cover || scrollY < height) paint(now);
    };

    const go = (to: number, ms: number, done?: () => void) => {
      if (Math.abs(to - x) > 1) facing = to > x ? 1 : -1;
      glide = { from: x, to, start: performance.now(), ms, done };
    };

    const settle = () => { cover = false; facing = 1; };

    arrive.current = (to) => {
      const target = findStop(to).x;
      if (calm.matches) { x = target; resize(); return; }
      if (cover) { scrollTo(0, 0); settle(); }
      else if (!glide && Math.abs(target - x) > 1) go(target, 900, () => { facing = 1; }); // back or forward button
      if (!frame) resize();
    };

    // A click on any page link starts the drive; the page opens on arrival.
    const onClick = (e: MouseEvent) => {
      if (cover) { e.preventDefault(); e.stopPropagation(); if (glide) glide.start = -1e9; return; } // click again to skip
      const link = (e.target as Element).closest?.('a');
      if (!link || calm.matches || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.search || url.pathname === location.pathname || !stops.some((s) => s.path === url.pathname)) return;
      e.preventDefault(); e.stopPropagation();

      height = Math.max(0, height - scrollY);
      cover = true;
      el.classList.add('driving');
      const target = findStop(url.pathname).x;
      go(target, Math.min(2300, 1300 + Math.abs(target - x) / 8), () => {
        router.push(url.pathname);
        setTimeout(() => { if (cover) location.href = url.href; }, 5000);
      });
    };

    resize();
    document.fonts?.ready.then(() => paint(performance.now()));
    if (!calm.matches) { last = performance.now(); frame = requestAnimationFrame(tick); }
    document.addEventListener('click', onClick, true);
    addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', onClick, true);
      removeEventListener('resize', resize);
    };
  }, [router]);

  useEffect(() => arrive.current(path), [path]);

  return <div ref={box} className="road-scene" aria-hidden="true"><canvas ref={canvas} /></div>;
}
