import { cn } from '@/lib/cn';

/** Official logo (Devicon SVG, stored locally). Sits on a light tile so dark logos stay visible in both themes. */
export function TechIcon({ icon, name, size = 40, className }: { icon: string; name: string; size?: number; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center rounded-xl bg-white/95 p-2 shadow-sm ring-1 ring-black/5', className)} style={{ width: size + 16, height: size + 16 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/icons/${icon}.svg`} alt={`${name} logo`} width={size} height={size} loading="lazy" decoding="async" />
    </span>
  );
}
