import Image from 'next/image';
import Link from 'next/link';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ScrollReveal } from '@/components/animations/ScrollReveal';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { getRelatedProjects } from '@/data/projects';
import type { Project } from '@/types/portfolio';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollReveal>
      <section className="surface p-4 sm:p-5">
        <h2 className="mb-2 text-lg font-bold text-fg">{title}</h2>
        {children}
      </section>
    </ScrollReveal>
  );
}

function List({ items, marker = 'bg-brand' }: { items: readonly string[]; marker?: string }) {
  return (
    <ul className="space-y-1.5 text-xs leading-relaxed text-muted sm:text-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-3"><span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${marker}`} />{item}</li>
      ))}
    </ul>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  const related = getRelatedProjects(project.slug);
  return (
    <div className="page-wrap space-y-4 py-6 sm:py-8">
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-cyan">← All projects</Link>
      <header className="surface overflow-hidden">
        <Image src={project.image} alt={project.imageAlt} priority sizes="(min-width:1280px) 960px, 100vw" className="max-h-[18rem] w-full object-contain object-top" />
        <div className="space-y-3 p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">{project.category} · {project.tagline}</p>
          <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-4xl">{project.title}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{project.description}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={project.githubUrl} external><Icon name="github" size={16} /> View on GitHub</ButtonLink>
            {project.liveUrl && <ButtonLink href={project.liveUrl} external variant="ghost"><Icon name="external" size={16} /> Live demo</ButtonLink>}
          </div>
          {!project.liveUrl && <p className="text-xs text-muted">No live deployment is published for this project yet.</p>}
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <Block title="Overview"><p className="leading-relaxed text-muted">{project.description}</p></Block>
        <Block title="Problem statement"><p className="leading-relaxed text-muted">{project.problem}</p></Block>
        <Block title="Objectives"><List items={project.objectives} /></Block>
        <Block title="Main features"><List items={project.features} marker="bg-cyan" /></Block>
        <Block title="Technologies">
          <ul className="flex flex-wrap gap-2">{project.tech.map((t) => <li key={t} className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-cyan">{t}</li>)}</ul>
        </Block>
        <Block title="Architecture overview"><p className="leading-relaxed text-muted">{project.architecture}</p></Block>
      </div>

      <Block title="Screenshot">
        <Image src={project.image} alt={`${project.imageAlt} (full screenshot)`} sizes="(min-width:1280px) 900px, 100vw" className="max-h-[24rem] w-full rounded-xl border border-line object-contain" />
      </Block>

      <Block title="Planned improvements">
        <p className="mb-3 text-xs text-muted">These are ideas for future work and are not part of the current version.</p>
        <List items={project.roadmap} marker="bg-violet" />
      </Block>

      <section aria-labelledby="related-title" className="pt-2">
        <h2 id="related-title" className="mb-3 text-xl font-bold text-fg">Related projects</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {related.map((p) => <li key={p.slug}><ProjectCard project={p} /></li>)}
        </ul>
      </section>
    </div>
  );
}
