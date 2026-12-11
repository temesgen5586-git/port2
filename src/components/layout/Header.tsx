'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { profile } from '@/data/profile';
import { cn } from '@/lib/cn';
import { isActive } from '@/lib/nav';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { MobileNavigation } from './MobileNavigation';

/** Sticky top bar: logo, primary navigation (xl and up; a drawer below that), theme toggle and CV download. */
export function Header() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  return (
    <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-xl">
      <div className="page-wrap flex h-[var(--header-h)] items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <MobileNavigation />
          <Link href="/" aria-label="Temesgen Worku, home" className="inline-flex items-center gap-2.5">
            <Logo className="h-7 w-auto" />
            <span className="hidden text-lg font-bold tracking-tight text-fg sm:inline">{profile.name}</span>
          </Link>
        </div>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-sm font-medium transition',
                      active ? 'bg-brand text-white shadow-glow' : 'text-muted hover:bg-brand/10 hover:text-fg',
                    )}
                  >
                    {item.href === '/' && <Icon name="home" size={15} />}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a href={profile.resumeUrl} download className="btn-ghost hidden !px-4 !py-2 sm:inline-flex">
            Download CV <Icon name="download" size={15} />
          </a>
        </div>
      </div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-brand-gradient" style={{ scaleX: progress }} />
    </header>
  );
}
