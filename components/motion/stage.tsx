'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Sweeps between pages, and the button that stops everything moving. */
export function MotionStage() {
  const path = usePathname();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-paused', paused);
  }, [paused]);

  return (
    <>
      <div key={path} className="sweep" aria-hidden="true"><i /><i /><i /></div>
      <button type="button" className="pause" onClick={() => setPaused((p) => !p)}>{paused ? 'Start motion' : 'Pause motion'}</button>
    </>
  );
}
