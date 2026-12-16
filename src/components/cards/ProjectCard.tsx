import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/types/portfolio';
import { Icon } from '@/components/ui/Icon';

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <article data-cursor="card" className="surface group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-glow">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={`View details of ${project.title}`}>
        <Image src={project.image} alt={project.imageAlt} priority={priority} sizes="(min-width:1280px) 420px, (min-width:640px) 45vw, 92vw" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full border border-line bg-bg/80 px-3 py-1 text-xs font-medium text-fg backdrop-blur">{project.category}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="text-lg font-bold text-fg">{project.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{project.description}</p>
        </div>
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-cyan">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Link href={`/projects/${project.slug}`} className="btn-primary !min-h-[36px] !px-3 !py-1.5 text-xs">
            View Details <Icon name="arrow" size={15} />
          </Link>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[36px] !px-3 !py-1.5 text-xs" aria-label={`${project.title} on GitHub`}>
            <Icon name="github" size={15} /> GitHub
          </a>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-[36px] !px-3 !py-1.5 text-xs" aria-label={`${project.title} live demo`}>
              <Icon name="external" size={15} /> Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
