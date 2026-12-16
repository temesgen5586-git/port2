import type { Metadata } from 'next';
import { EducationCard } from '@/components/cards/EducationCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { PageHeader } from '@/components/ui/PageHeader';
import { education } from '@/data/education';

export const metadata: Metadata = { title: 'Education', description: `${education.degree} at ${education.institution}.`, alternates: { canonical: '/education' } };

export default function EducationPage() {
  return (
    <>
      <PageHeader eyebrow="Education" title={<>Academic <span className="gradient-text">foundation</span></>} description="Formal software engineering education that supports my hands-on projects." />
      <div className="page-wrap space-y-6 py-6 sm:py-8">
        <ScrollReveal><EducationCard entry={education} /></ScrollReveal>
        <ScrollReveal>
          <section aria-labelledby="courses">
            <h2 id="courses" className="mb-3 text-xl font-bold text-fg">Key coursework</h2>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {education.courses.map((c) => <li key={c} className="surface px-3 py-2 text-xs font-medium text-fg">{c}</li>)}
            </ul>
          </section>
        </ScrollReveal>
      </div>
    </>
  );
}
