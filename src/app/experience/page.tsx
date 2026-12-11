import type { Metadata } from 'next';
import { ExperienceCard } from '@/components/cards/ExperienceCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { PageHeader } from '@/components/ui/PageHeader';
import { experience } from '@/data/experience';
import type { ExperienceKind } from '@/types/portfolio';

export const metadata: Metadata = { title: 'Experience', description: 'Project, team and academic experience.', alternates: { canonical: '/experience' } };

const groups: { kind: ExperienceKind; empty?: string }[] = [
  { kind: 'Professional employment', empty: 'No formal employment is listed yet. I am open to internships, freelance and junior roles.' },
  { kind: 'Personal & team projects' },
  { kind: 'Academic' },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Experience" title={<>My <span className="gradient-text">journey</span> so far</>} description="Employment, project and academic experience, kept separate so each is described honestly." />
      <div className="page-wrap space-y-12 py-10">
        {groups.map((group) => {
          const entries = experience.filter((e) => e.kind === group.kind);
          return (
            <section key={group.kind} aria-labelledby={`g-${group.kind}`}>
              <h2 id={`g-${group.kind}`} className="mb-5 text-2xl font-bold text-fg">{group.kind}</h2>
              {entries.length === 0 ? (
                <p className="surface p-5 text-sm text-muted">{group.empty}</p>
              ) : (
                <div className="space-y-5 sm:ml-7 sm:border-l sm:border-line sm:pl-8">
                  {entries.map((e, i) => <ScrollReveal key={e.role + e.organization} delay={i * 0.05}><ExperienceCard entry={e} /></ScrollReveal>)}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}
