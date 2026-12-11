'use client';

import { cn } from '@/lib/cn';

interface Props<T extends string> { options: readonly T[]; value: T; onChange: (v: T) => void; label: string; counts?: Record<string, number> }

/** Toggle-button group (aria-pressed). Used for category tabs and view switching. */
export function SkillTabs<T extends string>({ options, value, onChange, label, counts }: Props<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn('inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition', active ? 'border-transparent bg-brand-gradient text-white shadow-glow' : 'border-line bg-card/60 text-muted hover:border-brand hover:text-fg')}
          >
            {option}
            {counts && <span className={cn('rounded-full px-1.5 text-[11px]', active ? 'bg-white/25' : 'bg-line/60')}>{counts[option]}</span>}
          </button>
        );
      })}
    </div>
  );
}
