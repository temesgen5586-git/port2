import Link from 'next/link';
import { cn } from '@/lib/cn';

interface ButtonLinkProps {
  href: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  download?: boolean;
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
}

/** Link styled as a button. Internal links use next/link; external ones open safely in a new tab. */
export function ButtonLink({ href, variant = 'primary', external, download, className, children, ...rest }: ButtonLinkProps) {
  const classes = cn(variant === 'primary' ? 'btn-primary' : 'btn-ghost', className);
  if (external || download || href.startsWith('mailto:')) {
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(download ? { download: true } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
