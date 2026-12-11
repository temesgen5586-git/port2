import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { navigation } from '@/data/navigation';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pageEntries = navigation.map((item) => ({
    url: absoluteUrl(item.href),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: item.href === '/' ? 1 : 0.8,
  }));
  const projectEntries = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));
  return [...pageEntries, ...projectEntries];
}
