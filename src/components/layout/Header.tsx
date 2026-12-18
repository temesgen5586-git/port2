'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { profile } from '@/data/profile';
import { cn } from '@/lib/cn';
import { isActive } from '@/lib/nav';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SiteSearch } from './SiteSearch';

/** Keep the primary routes directly accessible at every viewport size. */
export function Header() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-xl">
      <div className="page-wrap flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 lg:h-[var(--header-h)] lg:flex-nowrap lg:py-0">
        <Link href="/" aria-label="Temesgen Worku, home" className="order-1 inline-flex min-w-0 items-center gap-2">
          <Logo className="h-6 w-auto" />
          <span className="hidden text-sm font-bold tracking-tight text-fg lg:inline">{profile.name}</span>
        </Link>

        <nav aria-label="Primary" className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1">
          <ul className="flex flex-wrap items-center justify-center gap-1">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-9 items-center rounded-full px-2 text-[11px] font-medium transition sm:px-2.5 sm:text-xs lg:px-3',
                      active ? 'bg-brand text-white shadow-glow' : 'text-muted hover:bg-brand/10 hover:text-fg',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-2">
          <SiteSearch />
          <ThemeToggle />
        </div>
      </div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-brand-gradient" style={{ scaleX: progress }} />
    </header>
  );
}
