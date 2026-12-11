import { cn } from '@/lib/cn';

export function Badge({ children, className, dot }: { children: React.ReactNode; className?: string; dot?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-3 py-1 text-xs font-medium text-fg', className)}>
      {dot && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ok shadow-[0_0_8px_rgb(var(--ok))]" />}
      {children}
    </span>
  );
}
