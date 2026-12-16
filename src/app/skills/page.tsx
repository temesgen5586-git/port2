import type { Metadata } from 'next';
import { SkillsGrid } from '@/components/skills/SkillsGrid';
import { PageHeader } from '@/components/ui/PageHeader';
import { skills } from '@/data/skills';

export const metadata: Metadata = { title: 'Skills', description: 'Technology stack: frontend, backend, databases, DevOps and tools.', alternates: { canonical: '/skills' } };

export default function SkillsPage() {
  return (
    <>
      <PageHeader eyebrow="Technology showcase" title={<>My <span className="gradient-text">tech stack</span></>} description={`${skills.length} technologies across frontend, backend, databases, DevOps and tooling. Switch category or layout to explore.`} />
      <div className="page-wrap py-6 sm:py-8"><SkillsGrid /></div>
    </>
  );
}
