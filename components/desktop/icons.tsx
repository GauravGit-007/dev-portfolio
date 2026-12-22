import { Sprite } from '../sprite';

/** A folder. Projects get their own colour and emblem on the front. */
export function Folder({ color = '#ffcf4a', sprite }: { color?: string; sprite?: string }) {
  return (
    <span className="ico">
      <svg viewBox="0 0 64 56" aria-hidden="true">
        <path d="M4 10a5 5 0 0 1 5-5h15l6 7h25a5 5 0 0 1 5 5v30H4z" fill={color} />
        <path d="M4 10a5 5 0 0 1 5-5h15l6 7h25a5 5 0 0 1 5 5v30H4z" fill="#0003" />
        <path d="M2 21h60l-3 28a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill={color} />
        <path d="M2 21h60l-.3 3H2.300z" fill="#fff8" />
      </svg>
      {sprite && <Sprite name={sprite} />}
    </span>
  );
}

const drawings = {
  text: <><path d="M12 3h28l13 13v37H12z" fill="#fff" stroke="#9aa7b8" strokeWidth="1.5" /><path d="M40 3v13h13" fill="#d5dde8" /><path d="M19 25h27M19 32h27M19 39h18" stroke="#6f8099" strokeWidth="2.5" /></>,
  pdf: <><path d="M12 3h28l13 13v37H12z" fill="#fff" stroke="#9aa7b8" strokeWidth="1.5" /><path d="M40 3v13h13" fill="#d5dde8" /><path d="M6 27h42v17H6z" fill="#d8352a" /><text x="27" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">PDF</text></>,
  mail: <><rect x="4" y="10" width="56" height="38" rx="4" fill="#fff" stroke="#2468c8" strokeWidth="2" /><path d="m5 13 27 21 27-21" fill="none" stroke="#2468c8" strokeWidth="3" /></>,
  terminal: <><rect x="4" y="6" width="56" height="44" rx="5" fill="#14181f" /><path d="m13 19 9 8-9 8M27 37h14" fill="none" stroke="#6bf28c" strokeWidth="4" /></>,
  screen: <><rect x="4" y="5" width="56" height="37" rx="4" fill="#26364d" /><rect x="8" y="9" width="24" height="29" fill="#ffc821" /><rect x="32" y="9" width="24" height="29" fill="#ff5436" /><path d="M24 42h16l3 9H21z" fill="#8797ad" /></>,
  person: <><circle cx="32" cy="28" r="25" fill="#2f7de1" /><circle cx="32" cy="22" r="9" fill="#fff" /><path d="M15 45c3-11 9-14 17-14s14 3 17 14a25 25 0 0 1-34 0" fill="#fff" /></>,
  work: <><path d="M22 14V8h20v6" fill="none" stroke="#6b4423" strokeWidth="4" /><rect x="4" y="14" width="56" height="37" rx="5" fill="#a9713d" /><path d="M4 30h56" stroke="#6b4423" strokeWidth="3" /><rect x="27" y="26" width="10" height="9" fill="#ffcf4a" /></>,
};
export type Drawing = keyof typeof drawings;

export const Icon = ({ name }: { name: Drawing }) => (
  <span className="ico"><svg viewBox="0 0 64 56" aria-hidden="true">{drawings[name]}</svg></span>
);

/** Morning at India Gate. */
export function Wallpaper() {
  return (
    <svg className="wallpaper" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#1f6fd6" /><stop offset="1" stopColor="#bfe6fb" /></linearGradient></defs>
      <path fill="url(#sky)" d="M0 0h1600v900H0z" />
      <g fill="#fff" opacity=".85">
        <path d="M150 300a40 40 0 0 1 60-34 58 58 0 0 1 108 12 32 32 0 0 1 18 60H176a30 30 0 0 1-26-38M1180 190a34 34 0 0 1 52-28 50 50 0 0 1 92 10 27 27 0 0 1 14 50h-136a26 26 0 0 1-22-32" />
      </g>
      <path fill="#86b8a4" d="M0 690c120-50 210-20 300-46s150-10 240 8 180-22 300-16 170-18 260 4 190-32 290-6 120 0 210 12v254H0z" />
      <path fill="#4d9272" d="M0 730c90-40 180-10 260-30s150 20 250 12h590c90 10 150-34 250-16s140-16 250 6v198H0z" />
      <path fill="#7cbf5a" d="M0 768h1600v132H0z" /><path fill="#5da345" d="M0 768h1600v16H0z" />
      <g className="gate">
        <path fill="#e8dcc0" d="M735 768h130l190 132H545z" />
        <path fill="#e2b98a" d="M640 390h320v380h-92V566a68 68 0 0 0-136 0v204h-92z" />
        <path fill="#c4935f" d="M900 390h60v380h-60zM732 566a68 68 0 0 1 136 0v6a68 68 0 0 0-124 4v194h-12z" />
        <path fill="#edcda4" d="M622 368h356v26H622zM660 330h280v38H660zM700 300h200v30H700zM740 280h120v20H740z" />
        <path fill="#c4935f" d="M622 390h356v8H622zM660 362h280v6H660zM640 500h92v7h-92zM868 500h92v7h-92z" />
        <path fill="#c4935f" d="M662 540h46v70h-46zM892 540h46v70h-46z" opacity=".6" />
      </g>
      
      <g fill="#1e5b45">{[70, 210, 360, 500, 640, 790, 940, 1080, 1570].map((x, i) => <g key={x}><path d={`M${x - 5} 700h10v84h-10z`} /><ellipse cx={x} cy={680 - (i % 3) * 12} rx="48" ry={62 + (i % 2) * 12} /></g>)}</g>
    </svg>
  );
}
