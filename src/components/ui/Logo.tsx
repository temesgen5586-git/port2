import { useId } from 'react';

/** Each instance gets its own gradient id: duplicate ids break painting when the first copy sits in a hidden subtree. */
export function Logo({ className = 'h-9 w-auto' }: { className?: string }) {
  const id = `tw-g-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 72 40" className={className} role="img" aria-label="TW logo">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12D8F5" />
          <stop offset=".5" stopColor="#087BFF" />
          <stop offset="1" stopColor="#792BFF" />
        </linearGradient>
      </defs>
      <path d="M3 6h24M15 6v28" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M31 6l8 28 8-20 8 20 8-28" stroke={`url(#${id})`} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
