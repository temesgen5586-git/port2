'use client';

import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { navigation } from '@/data/navigation';
import { profile } from '@/data/profile';
import { Logo } from '@/components/ui/Logo';
import { SocialLinks } from '@/components/ui/SocialLinks';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-bg2/60">
      <div className="page-wrap grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo className="h-8 w-auto" />
          <p className="max-w-sm text-sm leading-relaxed text-muted">{profile.tagline} {profile.title}.</p>
          <SocialLinks />
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-sm font-semibold text-fg">Quick links</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition hover:text-cyan">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 text-sm font-semibold text-fg">Get in touch</h2>
          <a href={`mailto:${profile.email}`} className="break-all text-sm text-muted transition hover:text-cyan">{profile.email}</a>
          <p className="mt-1 text-sm text-muted">{profile.location}</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="page-wrap flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line px-4 text-fg transition hover:border-brand hover:bg-brand/10">
            <ArrowUp size={14} aria-hidden="true" /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
