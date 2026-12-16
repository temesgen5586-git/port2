import type { ExperienceEntry } from '@/types/portfolio';

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  return (
    <article className="surface relative p-4 sm:p-5">
      <span aria-hidden="true" className="absolute -left-[2.05rem] top-7 hidden h-3.5 w-3.5 rounded-full border-2 border-brand bg-bg shadow-[0_0_12px_rgb(var(--brand))] sm:block" />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-fg">{entry.role}</h3>
          <p className="text-sm font-medium text-cyan">{entry.organization}</p>
        </div>
        <p className="rounded-full border border-line px-3 py-1 text-xs text-muted">{entry.period}</p>
      </div>
      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
        {entry.highlights.map((h) => (
          <li key={h} className="flex gap-2"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />{h}</li>
        ))}
      </ul>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
        {entry.tech.map((t) => <li key={t} className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-cyan">{t}</li>)}
      </ul>
    </article>
  );
}
