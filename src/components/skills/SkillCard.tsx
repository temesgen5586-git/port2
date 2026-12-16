import type { Skill } from '@/types/portfolio';
import { TechIcon } from '@/components/ui/TechIcon';

export type SkillView = 'bento' | 'compact' | 'detailed';

export function SkillCard({ skill, view }: { skill: Skill; view: SkillView }) {
  if (view === 'compact') {
    return (
      <div data-cursor="card" title={skill.name} className="surface flex flex-col items-center gap-1.5 p-2.5 text-center transition hover:-translate-y-1 hover:border-brand">
        <TechIcon icon={skill.icon} name={skill.name} size={28} />
        <span className="text-xs font-semibold text-fg">{skill.name}</span>
      </div>
    );
  }
  if (view === 'detailed') {
    return (
      <div data-cursor="card" className="surface flex items-start gap-3 p-3 transition hover:border-brand">
        <TechIcon icon={skill.icon} name={skill.name} size={30} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-fg">{skill.name}</h3>
            <span className="rounded-full bg-violet/15 px-2 py-0.5 text-[11px] font-medium text-violet">{skill.category}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">{skill.description}</p>
        </div>
      </div>
    );
  }
  return (
    <div data-cursor="card" className="surface group flex h-full flex-col gap-2 p-3 transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-glow">
      <TechIcon icon={skill.icon} name={skill.name} size={30} />
      <div>
        <h3 className="font-bold text-fg">{skill.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">{skill.description}</p>
      </div>
      <span className="mt-auto w-fit rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-cyan">{skill.category}</span>
    </div>
  );
}
