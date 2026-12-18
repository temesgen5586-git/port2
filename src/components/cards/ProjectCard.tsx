import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/types/portfolio';
import { Icon } from '@/components/ui/Icon';

export function ProjectCard({ project, priority, onPreview }: { project: Project; priority?: boolean; onPreview?: () => void }) {
  const image = (
    <>
      <Image src={project.image} alt={project.imageAlt} priority={priority} sizes="(min-width:1280px) 500px, (min-width:640px) 45vw, 92vw" className="mx-auto h-full w-full max-w-[500px] object-cover object-top transition duration-500 group-hover:scale-105" />
      <span className="absolute left-3 top-3 rounded-full border border-line bg-bg/80 px-3 py-1 text-xs font-medium text-fg backdrop-blur">{project.category}</span>
      {onPreview && <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-full bg-bg/80 p-2 text-fg backdrop-blur"><Icon name="external" size={14} /></span>}
    </>
  );

  return (
    <article data-cursor="card" className="surface group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-glow">
      {onPreview ? (
        <button type="button" onClick={onPreview} className="relative block h-36 w-full overflow-hidden sm:h-44" aria-label={`Preview ${project.title}`}>{image}</button>
      ) : (
        <Link href={`/projects/${project.slug}`} className="relative block h-36 overflow-hidden sm:h-44" aria-label={`View details of ${project.title}`}>{image}</Link>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div>
          <h3 className="text-lg font-bold text-fg">{project.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{project.description}</p>
        </div>
        {onPreview ? (
          <p className="mt-auto pt-1 text-[10px] text-muted">Open the image for project details</p>
        ) : (
          <Link href={`/projects/${project.slug}`} className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-semibold text-cyan hover:underline">
            View details <Icon name="arrow" size={13} />
          </Link>
        )}
      </div>
    </article>
  );
}
