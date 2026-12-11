import { profile } from '@/data/profile';
import { skills } from '@/data/skills';
import { socials } from '@/data/socials';
import { absoluteUrl } from './site';

export { serializeJsonLd } from './json-ld-serialize';

/** Person structured data. Only facts already published on the portfolio are included. */
export function buildPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    url: absoluteUrl('/'),
    image: absoluteUrl('/opengraph-image'),
    address: { '@type': 'PostalAddress', addressLocality: 'Bahir Dar', addressCountry: 'ET' },
    sameAs: socials.filter((social) => social.platform !== 'email').map((social) => social.href),
    knowsAbout: skills.map((skill) => skill.name),
  };
}
