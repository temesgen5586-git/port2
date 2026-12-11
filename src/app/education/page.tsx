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
      <div className="page-wrap space-y-8 py-10">
        <ScrollReveal><EducationCard entry={education} /></ScrollReveal>
        <ScrollReveal>
          <section aria-labelledby="courses">
            <h2 id="courses" className="mb-4 text-2xl font-bold text-fg">Key coursework</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {education.courses.map((c) => <li key={c} className="surface px-4 py-3 text-sm font-medium text-fg">{c}</li>)}
            </ul>
          </section>
        </ScrollReveal>
      </div>
    </>
  );
}
