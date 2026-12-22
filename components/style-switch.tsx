'use client';

import { usePathname } from 'next/navigation';
import { publicPath, StyleId, styles } from '@/lib/styles';

export function StyleSwitch({ current }: { current: StyleId }) {
  const path = publicPath(usePathname());
  return (
    <details className="switch">
      <summary>Change design</summary>
      <ul>
        {styles.map((s) => (
          <li key={s.id}>
            <a href={`${path}?style=${s.id}`} aria-current={s.id === current ? 'true' : undefined}>{s.name}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
