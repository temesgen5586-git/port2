import { cn } from '@/lib/cn';

interface Props { eyebrow?: string; title: React.ReactNode; description?: string; className?: string; as?: 'h1' | 'h2' }

export function SectionHeading({ eyebrow, title, description, className, as: Tag = 'h2' }: Props) {
  return (
    <div className={cn('max-w-2xl', className)}>
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{eyebrow}</p>}
      <Tag className={cn('font-bold tracking-tight text-fg', Tag === 'h1' ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl')}>{title}</Tag>
      {description && <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>}
    </div>
  );
}
