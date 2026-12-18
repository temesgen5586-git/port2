'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';

const pages = [
  { title: 'Home', href: '/', description: 'Portfolio home, introduction, featured work, skills, and contact.' },
  { title: 'About', href: '/about', description: 'Biography, journey, interests, and current focus.' },
  { title: 'Contact', href: '/contact', description: 'Contact form, email, location, and social links.' },
  { title: 'Experience', href: '/experience', description: 'Professional, project, and academic experience.' },
  { title: 'Projects', href: '/projects', description: 'Applications, case studies, project demos, and source code.' },
  { title: 'Skills', href: '/skills', description: 'Frontend, backend, database, DevOps, and tooling skills.' },
  { title: 'Education', href: '/education', description: `${education.degree}, ${education.institution}, and coursework.` },
];

const searchItems = [
  ...pages.map((page) => ({ ...page, type: 'Page' })),
  ...projects.map((project) => ({
    title: project.title,
    href: `/projects/${project.slug}`,
    type: 'Project',
    description: `${project.description} ${project.problem} ${project.builtWith} ${project.result} ${project.tech.join(' ')} ${project.frameworks.join(' ')} ${project.languages.join(' ')} ${project.tools.join(' ')} ${project.githubUrl} ${project.liveUrl ?? ''} ${project.demoUrl ?? ''}`,
  })),
  ...skills.map((skill) => ({
    title: skill.name,
    href: '/skills',
    type: skill.category,
    description: `${skill.category}. ${skill.description}`,
  })),
  ...experience.map((entry) => ({
    title: entry.role,
    href: '/experience',
    type: 'Experience',
    description: `${entry.organization} ${entry.period} ${entry.highlights.join(' ')} ${entry.tech.join(' ')}`,
  })),
  ...education.courses.map((course) => ({
    title: course,
    href: '/education',
    type: 'Coursework',
    description: `${education.degree} at ${education.institution}`,
  })),
  {
    title: `${profile.name} biography`,
    href: '/about',
    type: 'About',
    description: `${profile.intro} ${profile.bio.join(' ')} ${profile.journey.map((step) => `${step.title} ${step.description}`).join(' ')} ${profile.interests.join(' ')} ${profile.whatIBuild.join(' ')}`,
  },
];

export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener('keydown', onShortcut);
    return () => document.removeEventListener('keydown', onShortcut);
  }, []);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return pages.map((page) => ({ ...page, type: 'Page' }));
    return searchItems
      .filter((item) => {
        const searchable = `${item.title} ${item.type} ${item.description}`.toLowerCase();
        return terms.every((term) => searchable.includes(term));
      })
      .slice(0, 10);
  }, [query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the portfolio"
        className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-card/70 px-2.5 text-xs text-muted transition hover:border-brand hover:text-fg"
      >
        <Search size={15} aria-hidden="true" /><span className="hidden sm:inline">Search</span>
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 p-3 pt-[12vh] backdrop-blur-sm sm:p-6 sm:pt-[14vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="site-search-title" className="surface w-full max-w-xl overflow-hidden bg-bg shadow-2xl">
            <h2 id="site-search-title" className="sr-only">Search the portfolio</h2>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={18} className="shrink-0 text-cyan" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages, projects, skills..."
                aria-label="Search pages, projects, and skills"
                className="h-12 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted"
              />
              <button type="button" onClick={close} aria-label="Close search" className="rounded-full p-2 text-muted hover:bg-brand/10 hover:text-fg">
                <X size={17} />
              </button>
            </div>
            <ul className="max-h-[55vh] overflow-y-auto p-2" aria-live="polite">
              {results.map((result) => (
                <li key={`${result.type}-${result.title}-${result.href}`}>
                  <Link href={result.href} onClick={close} className="block rounded-xl px-3 py-2.5 transition hover:bg-brand/10 focus-visible:bg-brand/10">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-fg">{result.title}</span>
                      <span className="shrink-0 text-[10px] uppercase tracking-wide text-cyan">{result.type}</span>
                    </span>
                    <span className="mt-0.5 block line-clamp-2 text-xs text-muted">{result.description}</span>
                  </Link>
                </li>
              ))}
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches found. Try another search.</li>}
            </ul>
            <p className="border-t border-line px-4 py-2 text-[10px] text-muted">Tip: press Ctrl+K or Cmd+K to search anywhere.</p>
          </section>
        </div>
      )}
    </>
  );
}
