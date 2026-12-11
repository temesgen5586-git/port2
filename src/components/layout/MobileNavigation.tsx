'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/navigation';
import { profile } from '@/data/profile';
import { cn } from '@/lib/cn';
import { isActive } from '@/lib/nav';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { SocialLinks } from '@/components/ui/SocialLinks';

/** Accessible drawer: focus moves in, Tab is trapped, Escape closes, and focus returns to the trigger. */
export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') return close();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open, close]);

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-label="Open navigation menu" aria-expanded={open} aria-controls="mobile-drawer" className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card/70 text-fg xl:hidden">
        <Menu size={20} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 xl:hidden" initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0 }}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
            <motion.div
              ref={panelRef}
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="absolute inset-y-0 left-0 w-[min(20rem,88vw)] overflow-y-auto border-r border-line bg-bg2"
              initial={{ x: reduce ? 0 : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: reduce ? 0 : '-100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
            >
              <button ref={closeRef} type="button" onClick={close} aria-label="Close navigation menu" className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-fg">
                <X size={20} aria-hidden="true" />
              </button>
              <div className="flex min-h-full flex-col gap-6 px-5 py-6">
                <Link href="/" onClick={() => setOpen(false)} aria-label="Temesgen Worku, home" className="inline-flex w-fit items-center gap-2.5">
                  <Logo className="h-7 w-auto" />
                  <span className="text-lg font-bold text-fg">{profile.name}</span>
                </Link>
                <nav aria-label="Mobile">
                  <ul className="flex flex-col gap-1">
                    {navigation.map((item) => {
                      const active = isActive(pathname, item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            aria-current={active ? 'page' : undefined}
                            className={cn('flex min-h-[48px] items-center gap-3 rounded-xl px-4 text-base font-medium transition', active ? 'bg-brand text-white shadow-glow' : 'text-muted hover:bg-brand/10 hover:text-fg')}
                          >
                            <Icon name={item.icon} size={18} />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <div className="mt-auto flex flex-col gap-4 border-t border-line pt-5">
                  <a href={profile.resumeUrl} download className="btn-primary w-full">
                    <Icon name="download" size={16} /> Download CV
                  </a>
                  <SocialLinks />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
