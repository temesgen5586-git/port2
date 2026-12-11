import { CircleCheck, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Icon } from '@/components/ui/Icon';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { profile } from '@/data/profile';
import { SectionIntro } from './SectionIntro';

export function JourneySection() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="page-wrap scroll-mt-24 py-12 sm:py-16">
      <SectionIntro headingId="journey-title" label="My Journey" title="Experience & Education" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_1fr_minmax(0,20rem)]">
        <ScrollReveal>
          <article data-cursor="card" className="glass-tile relative h-full overflow-hidden p-6">
            <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet/30 blur-3xl" />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow"><GraduationCap size={24} aria-hidden="true" /></span>
            <h3 className="relative mt-4 text-xl font-bold text-fg">Education</h3>
            <p className="relative mt-1 text-sm font-semibold text-cyan">{education.institution}</p>
            <p className="relative mt-1 text-sm text-fg">{education.degree}</p>
            <p className="relative mt-1 text-sm text-muted">{education.status} · expected {education.expectedGraduation}</p>
            <Link href="/education" className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline">View education <Icon name="arrow" size={14} /></Link>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <ol className="relative space-y-5 border-l border-brand/40 pl-7">
            {experience.map((e) => (
              <li key={e.role + e.organization} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.2rem] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-brand bg-bg shadow-[0_0_12px_rgb(var(--brand))]" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-fg">{e.role}</h3>
                    <p className="text-sm font-medium text-cyan">{e.organization}</p>
                  </div>
                  <p className="rounded-full border border-brand/40 bg-brand/10 px-3 py-0.5 text-xs font-medium text-fg">{e.period}</p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.highlights[0]}</p>
              </li>
            ))}
            <li className="pt-1"><Link href="/experience" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline">View full experience <Icon name="arrow" size={14} /></Link></li>
          </ol>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div data-cursor="card" className="glass-tile h-full p-6">
            <h3 className="text-xl font-bold text-fg">Key Highlights</h3>
            <ul className="mt-4 space-y-3">
              {profile.traits.map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm font-medium text-fg"><CircleCheck size={18} className="shrink-0 text-ok" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-line/60 pt-4 text-sm">
              {profile.currently.map((c) => <div key={c.label}><dt className="inline font-semibold text-fg">{c.label}: </dt><dd className="inline text-muted">{c.value}</dd></div>)}
            </dl>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
