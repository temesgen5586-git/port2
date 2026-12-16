import Image from 'next/image';
import Link from 'next/link';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { SectionIntro } from '@/components/home/SectionIntro';
import { Icon } from '@/components/ui/Icon';
import { projects } from '@/data/projects';

export function FeaturedProjects() {
  return (
    <section id="projects" aria-labelledby="featured-title" className="page-wrap scroll-mt-24 py-8 sm:py-10">
      <div className="relative">
        <SectionIntro headingId="featured-title" label="My Projects" title="Featured Projects" description="A collection of my latest and featured projects." className="!mb-6" />
        <Link href="/projects" className="btn-ghost mx-auto mb-6 flex w-fit md:absolute md:right-0 md:top-1 md:mx-0 md:mb-0">View All Projects <Icon name="arrow" size={15} /></Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Featured projects">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <ScrollReveal delay={i * 0.05} className="h-full">
              <article data-cursor="card" className="glass-tile group flex h-full flex-col overflow-hidden">
                <Link href={`/projects/${p.slug}`} aria-label={`View details of ${p.title}`} className="relative block aspect-[16/10] overflow-hidden">
                  <Image src={p.image} alt={p.imageAlt} sizes="(min-width:1280px) 300px, (min-width:640px) 45vw, 92vw" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg2/70 to-transparent" />
                </Link>
                <div className="flex flex-1 flex-col gap-2 p-3">
                  <div>
                    <h3 className="text-base font-bold text-fg">{p.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{p.description}</p>
                  </div>
                  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                    {p.tech.map((t) =>                     <li key={t} className="rounded-full border border-brand/30 bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-cyan">{t}</li>)}
                  </ul>
                  <div className="mt-auto flex items-center gap-3 pt-1 text-xs font-semibold">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} live demo`} className="inline-flex items-center gap-1 text-cyan hover:underline">Live Demo <Icon name="arrowUp" size={13} /></a>}
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} source code on GitHub`} className="inline-flex items-center gap-1 text-cyan hover:underline">View Code <Icon name="arrowUp" size={13} /></a>
                    <Link href={`/projects/${p.slug}`} aria-label={`Open ${p.title} case study`} className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white shadow-glow transition hover:brightness-110"><Icon name="arrow" size={16} /></Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
