import { profile } from '@/data/profile';

/** Public site URL without a trailing slash. Set NEXT_PUBLIC_SITE_URL in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

export const siteConfig = {
  name: `${profile.name} | Portfolio`,
  shortName: profile.name,
  description: `${profile.name}: ${profile.title}. ${profile.intro}`,
  locale: 'en_US',
} as const;

export function absoluteUrl(path = '/'): string {
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}
