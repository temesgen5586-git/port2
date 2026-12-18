'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Icon } from '@/components/ui/Icon';
import { TechIcon } from '@/components/ui/TechIcon';
import { skills } from '@/data/skills';
import { SkillTabs } from '@/components/skills/SkillTabs';
import { SectionIntro } from './SectionIntro';

/** Names are looked up in data/skills.ts so icons and categories always match the Skills page. */
const categories = ['All', 'Frontend', 'Backend', 'Database'] as const;
type FeaturedSkillCategory = (typeof categories)[number];
const highlighted = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Git'] as const;

export function SkillsSection() {
  const [category, setCategory] = useState<FeaturedSkillCategory>('All');
  const items = category === 'All'
    ? highlighted.map((n) => skills.find((s) => s.name === n)).filter((s): s is NonNullable<typeof s> => Boolean(s))
    : skills.filter((skill) => skill.category === category);
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-wrap scroll-mt-24 py-8 sm:py-10">
      <SectionIntro headingId="skills-title" label="My Skills" title="Technologies I work with" description={`${skills.length} technologies across frontend, backend, databases, DevOps and tools.`} />
      <SkillTabs label="Featured skill category" options={categories} value={category} onChange={setCategory} />
      <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9">
        {items.map((s, i) => (
          <li key={s.name}>
            <ScrollReveal delay={i * 0.02} y={10}>
              <div data-cursor="card" className="glass-tile flex h-full flex-col items-center gap-1 px-1.5 py-2.5 text-center">
                <TechIcon icon={s.icon} name={s.name} size={22} />
                <p className="text-xs font-semibold text-fg">{s.name}</p>
                <p className="text-[10px] text-muted">{s.category}</p>
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-center">
        <Link href="/skills" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline">View all {skills.length} technologies <Icon name="arrow" size={14} /></Link>
      </p>
    </section>
  );
}
