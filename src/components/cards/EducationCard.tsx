import { GraduationCap } from 'lucide-react';
import type { EducationEntry } from '@/types/portfolio';

export function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <article className="surface relative overflow-hidden p-5 sm:p-6">
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet/25 blur-3xl" />
      <div className="relative flex flex-wrap items-start gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow"><GraduationCap size={22} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-fg">{entry.degree}</h2>
          <p className="mt-1 text-sm font-medium text-cyan">{entry.institution}</p>
          <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-bg/40 p-2.5"><dt className="text-[10px] uppercase tracking-wider text-muted">Status</dt><dd className="mt-1 font-semibold text-fg">{entry.status}</dd></div>
            <div className="rounded-xl border border-line bg-bg/40 p-2.5"><dt className="text-[10px] uppercase tracking-wider text-muted">Expected graduation</dt><dd className="mt-1 font-semibold text-fg">{entry.expectedGraduation}</dd></div>
          </dl>
        </div>
      </div>
    </article>
  );
}
