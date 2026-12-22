/** One small looping scene per project, showing what the project does. */
const v = (i: number, extra = {}) => ({ '--i': i, ...extra }) as React.CSSProperties;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const scenes: Record<string, JSX.Element> = {
  // A long stream runs past; the good frame is lifted out as a vertical short.
  sharingan: (
    <>
      <g className="s-strip">{range(10).map((i) => <g key={i} transform={`translate(${i * 100 - 100} 170)`}><rect width="94" height="76" className="ink" /><rect x="7" y="14" width="80" height="48" className={i % 5 === 2 ? 'hot' : 'soft'} />{range(6).map((k) => <path key={k} d={`M${8 + k * 14} 4h7v5h-7zM${8 + k * 14} 67h7v5h-7z`} className="soft" />)}</g>)}</g>
      <g className="s-lift"><rect x="163" y="20" width="76" height="132" rx="8" className="ink" /><rect x="170" y="27" width="62" height="118" rx="4" className="hot" /><path d="m190 68 26 17-26 17z" className="soft" /></g>
    </>
  ),
  // A boss loses health while the reader follows the bar.
  medusa: (
    <>
      <rect x="40" y="36" width="320" height="30" className="ink" /><rect x="46" y="42" width="308" height="18" className="hot m-health" />
      <g className="m-boss"><path d="M120 250c0-90 20-130 80-130s80 40 80 130z" className="ink" /><path d="m140 140-26-44 44 22zM260 140l26-44-44 22z" className="ink" /><circle cx="176" cy="180" r="10" className="soft" /><circle cx="224" cy="180" r="10" className="soft" /></g>
      <path d="M30 54V24h30M340 24h30v30M370 226v36h-30M60 262H30v-36" className="line m-scan" />
    </>
  ),
  // Loud game sound, and the voice pulled out of it.
  daredevil: (
    <>
      {range(3).map((i) => <circle key={i} cx="200" cy="96" r="80" className="line d-ring" style={v(i)} />)}
      <circle cx="200" cy="96" r="17" className="hot" />
      {range(23).map((i) => <rect key={i} x={30 + i * 15} y={190} width="9" height="90" className={i > 7 && i < 15 ? 'hot d-bar' : 'ink d-bar'} style={v((i * 7) % 11)} />)}
    </>
  ),
  // A tiny platform game in a handheld.
  'pookie-boy-advance': (
    <>
      <rect x="20" y="50" width="360" height="200" rx="64" className="ink" /><svg x="110" y="76" width="180" height="140" viewBox="0 0 180 140"><rect width="180" height="140" className="soft" /><path d="M0 116h180v24H0z" className="hot" /><g className="p-blocks">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${100 + i * 120} 90h22v26h-22z`} className="ink" />)}</g><g className="p-hero"><path d="M36 84h24v32H36z" className="hot" /><path d="M50 90h6v6h-6z" className="ink" /></g></svg>
      <path d="M54 130h14v-14h14v14h14v14H82v14H68v-14H54z" className="soft p-pad" /><circle cx="342" cy="126" r="14" className="hot p-a" /><circle cx="314" cy="156" r="14" className="soft" />
    </>
  ),
  // The same memory, squeezed into half the space.
  turboquant: (
    <>
      <g className="t-press">{range(32).map((i) => <rect key={i} x={48 + (i % 8) * 39} y={62 + Math.floor(i / 8) * 46} width="33" height="40" className={i % 5 === 1 || i % 7 === 3 ? 'hot' : 'ink'} />)}</g>
      <rect x="10" y="42" width="22" height="216" className="ink t-left" /><rect x="368" y="42" width="22" height="216" className="ink t-right" />
    </>
  ),
  // The scales settle on an answer.
  'bharat-samvidhan-ai': (
    <>
      <path d="M192 56h16v190h-16zM130 246h140v18H130z" className="ink" />
      <g className="b-beam"><path d="M60 74h280v11H60z" className="ink" />{[72, 328].map((x) => <g key={x} className="b-pan" style={{ transformOrigin: `${x}px 80px` }}><path d={`M${x} 80l-44 88h88z`} className="line" /><path d={`M${x - 52} 168h104c0 28-24 40-52 40s-52-12-52-40`} className={x < 200 ? 'hot' : 'ink'} /></g>)}</g>
      <circle cx="200" cy="54" r="16" className="hot" />
    </>
  ),
  // Script lines are typed, then the clapper falls.
  'nolan-video-automation': (
    <>
      <g transform="translate(70 0)"><rect y="120" width="260" height="146" className="ink" /><g className="n-arm"><path d="M0 84h260v32H0z" className="ink" /><path d="M20 84h36l-18 32H2zM92 84h36l-18 32H74zM164 84h36l-18 32h-36zM236 84h24v12l-12 20h-30z" className="soft" /></g>{range(4).map((i) => <rect key={i} x="24" y={146 + i * 27} width={[200, 160, 210, 110][i]} height="11" className={i === 3 ? 'hot n-line' : 'soft n-line'} style={v(i)} />)}</g>
    </>
  ),
  // Emoji keep changing: guess the film.
  'cine-emoji': (
    <>
      {[80, 200, 320].map((x, i) => (
        <g key={x} className="c-face" style={v(i)}><circle cx={x} cy="140" r="52" className={i === 1 ? 'hot' : 'ink'} /><g className="c-eyes"><circle cx={x - 17} cy="128" r="7" className="soft" /><circle cx={x + 17} cy="128" r="7" className="soft" /></g><path d={i === 1 ? `M${x - 24} 150h48c-2 32-46 32-48 0` : `M${x - 22} 154c10 16 34 16 44 0v10c-10 14-34 14-44 0z`} className="soft" /></g>
      ))}
      {range(3).map((i) => <rect key={i} x={44 + i * 120} y="232" width="72" height="12" className="ink" />)}
    </>
  ),
  // A plane crosses the route map.
  udaan: (
    <>
      <path d="M40 236Q200-60 360 236" className="line dashed" /><circle cx="40" cy="236" r="14" className="hot" /><circle cx="360" cy="236" r="14" className="hot" />
      <g className="u-cloud"><path d="M90 206a20 20 0 0 1 32-16 30 30 0 0 1 54 8 16 16 0 0 1 4 32H104a16 16 0 0 1-14-24" className="soft" /></g>
      <path d="M46 0 14 6l-22 30H-18L-8 6h-22l-9 11h-8l6-17-6-17h8l9 11h22l-10-30h10L14-6z" className="ink u-plane" />
    </>
  ),
};

export const hasScene = (slug: string) => slug in scenes;

export function Scene({ slug }: { slug: string }) {
  return <svg className={`scene ${slug}`} viewBox="0 0 400 300" aria-hidden="true">{scenes[slug]}</svg>;
}
