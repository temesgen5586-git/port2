import { socials } from '@/data/socials';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export function SocialLinks({ className, include, compact }: { className?: string; include?: readonly string[]; compact?: boolean }) {
  const items = include ? socials.filter((s) => include.includes(s.platform)) : socials;
  return (
    <ul className={cn('flex flex-wrap items-center', compact ? 'gap-1' : 'gap-2', className)}>
      {items.map((s) => (
        <li key={s.platform}>
          <a
            href={s.href}
            aria-label={s.label}
            title={s.label}
            {...(s.platform === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            className={cn('flex items-center justify-center rounded-full border border-line bg-card/60 text-fg transition hover:-translate-y-0.5 hover:border-brand hover:bg-brand/15 hover:text-cyan', compact ? 'h-9 w-9' : 'h-10 w-10')}
          >
            <Icon name={s.platform} size={compact ? 16 : 18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
