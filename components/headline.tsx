'use client';

import { CSSProperties, Fragment, useEffect, useState } from 'react';
import Link from 'next/link';
import { Line, lines } from '@/lib/data/lines';
import { getProject } from '@/lib/data/projects';
import { Eyes } from './motion/eyes';

const HOLD = 5500; // how long a line stays up
const READ = 3200; // the same, once a line has been typed out
const TYPE = 42;
const ERASE = 15;

/** Moves through the lines for as long as the page is open. With `typing`, a line is erased and the next typed. */
function useLines(typing = false) {
  const [at, setAt] = useState({ i: 0, n: lines[0].text.length, erasing: false });
  const [playing, setPlaying] = useState(true);
  const [calm, setCalm] = useState(false);
  const { i, n, erasing } = at;
  const full = lines[i].text.length;
  const types = typing && !calm;

  // Visitors who ask for less motion start paused.
  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setCalm(true);
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const wait = !types ? HOLD : erasing ? ERASE : n < full ? TYPE : READ;
    let timer: ReturnType<typeof setTimeout>;
    const began = performance.now();
    const step = () => {
      // Hidden tabs and the In motion pause button hold the line where it is.
      if (document.hidden || document.documentElement.hasAttribute('data-paused')) { timer = setTimeout(step, 400); return; }
      // A slow device wakes up late, so it does several letters at once and keeps pace.
      const letters = Math.max(1, Math.min(8, Math.round((performance.now() - began) / wait)));
      const next = (i + 1) % lines.length;
      if (!types) setAt({ i: next, n: lines[next].text.length, erasing: false });
      else if (erasing && n === 0) setAt({ i: next, n: 1, erasing: false });
      else if (n === full && !erasing) setAt({ i, n: n - 1, erasing: true });
      else setAt({ i, n: erasing ? Math.max(0, n - letters) : Math.min(full, n + letters), erasing });
    };
    timer = setTimeout(step, wait);
    return () => clearTimeout(timer);
  }, [i, n, erasing, full, playing, types]);

  /** Pausing halfway through a line finishes it first, so nothing is left cut off. */
  const toggle = () => {
    if (playing) setAt({ i, n: full, erasing: false });
    setPlaying(!playing);
  };
  return { i, n: types ? n : full, line: lines[i], playing, toggle };
}

const About = ({ line }: { line: Line }) => <Link href={`/projects/${line.slug}`}>{getProject(line.slug)!.name}</Link>;

/** The headline. Every line is laid out at once, unseen, so the page never moves when they change. */
export function Headline({ typing }: { typing?: boolean }) {
  const { i, n, line, playing, toggle } = useLines(typing);
  return (
    <>
      <h1 className="lines">
        <span className="sr-only">{lines[0].text}</span>
        {lines.map((l, k) => k !== i && <span key={l.slug} className="unseen" aria-hidden="true">{l.text}</span>)}
        <span key={line.slug} className={typing ? 'typed' : 'turned'} aria-hidden="true">
          {typing ? <>{line.text.slice(0, n)}<i className="caret" /><span className="unseen">{line.text.slice(n)}</span></> : line.text}
        </span>
      </h1>
      <p className="line-from">
        <button type="button" onClick={toggle} aria-label={playing ? 'Pause the headline' : 'Play the headline'}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M4 2l9 6-9 6z'} /></svg>
        </button>
        <About line={line} />
      </p>
    </>
  );
}

const letters = (word: string) => word.split('').map((l, i) => <i key={i} style={{ '--i': i } as CSSProperties}>{l === ' ' ? '\u00a0' : l}</i>);

/** The same lines in giant type, for In motion. Its own pause button stops these too. */
export function BigHeadline() {
  const { line } = useLines();
  const { lead, words, eyes } = line.big;
  return (
    <>
      <h1>
        <span className="sr-only">{lines[0].text}</span>
        <Fragment key={line.slug}>
          <span className="lead-in" aria-hidden="true">{lead}</span>
          {words.map((word, i) => <span key={word} aria-hidden="true" className={`act ${['watches', 'listens', 'plays'][i]}`} style={{ '--row': i } as CSSProperties}>{letters(word)}{eyes && i === 0 && <Eyes />}</span>)}
        </Fragment>
      </h1>
      <p className="line-from"><About line={line} /></p>
    </>
  );
}
