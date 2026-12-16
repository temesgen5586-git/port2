import Link from 'next/link';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { Icon } from '@/components/ui/Icon';
import { TechIcon } from '@/components/ui/TechIcon';
import { skills } from '@/data/skills';
import { SectionIntro } from './SectionIntro';

/** Names are looked up in data/skills.ts so icons and categories always match the Skills page. */
const highlighted = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Git'];

export function SkillsSection() {
  const items = highlighted.map((n) => skills.find((s) => s.name === n)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return (
    <section id="skills" aria-labelledby="skills-title" className="page-wrap scroll-mt-24 py-8 sm:py-10">
      <SectionIntro headingId="skills-title" label="My Skills" title="Technologies I work with" description={`A versatile full-stack developer with ${skills.length} technologies across frontend, backend, databases, DevOps and tools.`} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-9">
        {items.map((s, i) => (
          <li key={s.name}>
            <ScrollReveal delay={i * 0.03} y={14}>
              <div data-cursor="card" className="glass-tile flex h-full flex-col items-center gap-1.5 px-2 py-3 text-center">
                <TechIcon icon={s.icon} name={s.name} size={26} />
                <p className="text-sm font-semibold text-fg">{s.name}</p>
                <p className="text-xs text-muted">{s.category}</p>
              </div>
            </ScrollReveal>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center">
        <Link href="/skills" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline">View all {skills.length} technologies <Icon name="arrow" size={14} /></Link>
      </p>
    </section>
  );
}
