import Link from 'next/link';
import { Project } from '@/lib/types';
import { Sprite } from './sprite';

export function Cartridge({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="cart">
      <span className="cart-shell">
        <span className="cart-grip" aria-hidden="true" />
        <span className="cart-label" style={{ '--c': project.color } as React.CSSProperties}>
          <Sprite name={project.sprite} />
          <span className="cart-name">{project.name}</span>
        </span>
      </span>
      <span className="cart-kind">{project.kind}</span>
      <span className="cart-line">{project.line}</span>
    </Link>
  );
}
