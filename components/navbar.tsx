'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { publicPath } from '@/lib/styles';

const items = [
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Notes', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = publicPath(usePathname());
  return (
    <header className="nav">
      <Link href="/" className="nav-name">Gaurav Jha</Link>
      <nav aria-label="Main">
        {items.map((item) => (
          <Link key={item.href} href={item.href} aria-current={pathname.startsWith(item.href) ? 'page' : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
