'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Sweeps between pages, and the button that stops everything moving. */
export function MotionStage() {
  const path = usePathname();
  const landed = useRef(path); // no curtain on the page you arrive on
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-paused', paused);
  }, [paused]);

  return (
    <>
      {path !== landed.current && <div key={path} className="sweep" aria-hidden="true"><i /><i /><i /></div>}
      <button type="button" className="pause" onClick={() => setPaused((p) => !p)}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d={paused ? 'M3 1l12 7-12 7z' : 'M2 1h4v14H2zM10 1h4v14h-4z'} /></svg>
        <span>{paused ? 'Start motion' : 'Pause motion'}</span>
      </button>
    </>
  );
}
