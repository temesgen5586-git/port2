import type { ExperienceEntry } from '@/types/portfolio';

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="surface relative p-5 sm:p-6">
      <span aria-hidden="true" className="absolute -left-[2.05rem] top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-brand bg-bg shadow-[0_0_12px_rgb(var(--brand))] sm:block" />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-fg">{entry.role}</h3>
          <p className="text-sm font-medium text-cyan">{entry.organization}</p>
        </div>
        <p className="rounded-full border border-line px-3 py-1 text-xs text-muted">{entry.period}</p>
      </div>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
        {entry.highlights.map((h) => (
          <li key={h} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />{h}</li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {entry.tech.map((t) => <li key={t} className="rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-cyan">{t}</li>)}
      </ul>
    </article>
  );
}
