import { GraduationCap } from 'lucide-react';
import type { EducationEntry } from '@/types/portfolio';

export function EducationCard({ entry }: { entry: EducationEntry }) {
  return (
    <article className="surface relative overflow-hidden p-6 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-violet/25 blur-3xl" />
      <div className="relative flex flex-wrap items-start gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-glow"><GraduationCap size={28} aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold text-fg">{entry.degree}</h2>
          <p className="mt-1 text-base font-medium text-cyan">{entry.institution}</p>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-bg/40 p-3"><dt className="text-xs uppercase tracking-wider text-muted">Status</dt><dd className="mt-1 font-semibold text-fg">{entry.status}</dd></div>
            <div className="rounded-xl border border-line bg-bg/40 p-3"><dt className="text-xs uppercase tracking-wider text-muted">Expected graduation</dt><dd className="mt-1 font-semibold text-fg">{entry.expectedGraduation}</dd></div>
          </dl>
        </div>
      </div>
    </article>
  );
}
