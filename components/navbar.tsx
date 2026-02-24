'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/container';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' }
];

import { motion, useScroll, useTransform } from 'framer-motion';

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const height = useTransform(scrollY, [0, 100], ['80px', '64px']);
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']
  );
  const borderBottomColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.1)']
  );
  const backdropBlur = useTransform(scrollY, [0, 100], ['blur(0px)', 'blur(12px)']);

  return (
    <motion.header
      style={{
        height,
        backgroundColor,
        borderBottomColor,
        backdropFilter: backdropBlur,
        WebkitBackdropFilter: backdropBlur
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b flex items-center transition-shadow duration-300"
    >
      <Container className="w-full">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-bold text-lg hover:text-muted-foreground transition-colors">
            Gaurav Jha
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm transition-colors',
                  pathname === item.href
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="md:hidden">
            <details className="group cursor-pointer">
              <summary className="list-none text-sm font-medium">Menu</summary>
              <div className="absolute top-full right-0 mt-2 bg-background border border-border rounded-lg p-4 space-y-3 min-w-40">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </details>
          </div>
        </div>
      </Container>
    </motion.header>
  );
}
