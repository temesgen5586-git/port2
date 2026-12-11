import { cn } from '@/lib/cn';

/** Centered section title with the small "— Label —" line above it, as in the reference design. */
export function SectionIntro({ label, title, description, className, headingId }: { label: string; title: string; description?: string; className?: string; headingId?: string }) {
  return (
    <div className={cn('mx-auto mb-10 max-w-2xl text-center', className)}>
      <p className="eyebrow">{label}</p>
      <h2 id={headingId} className="mt-3 text-3xl font-bold tracking-tight text-fg sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-base text-muted">{description}</p>}
    </div>
  );
}
