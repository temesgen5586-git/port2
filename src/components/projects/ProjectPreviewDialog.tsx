'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Link as LinkIcon, X } from 'lucide-react';
import type { Project } from '@/types/portfolio';

export function ProjectPreviewDialog({
  project,
  previous,
  next,
  onClose,
  onSelect,
}: {
  project: Project;
  previous: Project;
  next: Project;
  onClose: () => void;
  onSelect: (project: Project) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onSelect(previous);
      if (event.key === 'ArrowRight') onSelect(next);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [next, onClose, onSelect, previous]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section role="dialog" aria-modal="true" aria-labelledby="project-preview-title" className="surface relative max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-bg p-4 shadow-2xl sm:p-5">
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project preview" className="absolute right-3 top-3 z-10 rounded-full border border-line bg-bg/90 p-2 text-fg hover:border-brand">
          <X size={18} />
        </button>
        <div className="relative mx-auto mb-4 h-36 w-full max-w-[500px] overflow-hidden rounded-xl border border-line sm:h-48">
          <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width:768px) 500px, 94vw" className="object-cover object-top" />
        </div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan">{project.category} · {project.tagline}</p>
        <h2 id="project-preview-title" className="mt-1 text-xl font-bold text-fg">{project.title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <section className="rounded-xl border border-line bg-card/40 p-3">
            <h3 className="text-sm font-semibold text-fg">Problem</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{project.problem}</p>
          </section>
          <section className="rounded-xl border border-line bg-card/40 p-3">
            <h3 className="text-sm font-semibold text-fg">How it was built</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{project.builtWith}</p>
          </section>
          <section className="rounded-xl border border-line bg-card/40 p-3">
            <h3 className="text-sm font-semibold text-fg">Frameworks, languages & tools</h3>
            <p className="mt-1 text-xs text-muted">Frameworks: {project.frameworks.join(', ')}</p>
            <p className="mt-1 text-xs text-muted">Languages: {project.languages.join(', ')}</p>
            <p className="mt-1 text-xs text-muted">Tools: {project.tools.join(', ')}</p>
          </section>
          <section className="rounded-xl border border-line bg-card/40 p-3">
            <h3 className="text-sm font-semibold text-fg">Result</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{project.result}</p>
          </section>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Link href={`/projects/${project.slug}`} onClick={onClose} className="btn-primary !min-h-9 !px-3 !py-1.5 text-xs"><LinkIcon size={14} /> Project URL</Link>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-9 !px-3 !py-1.5 text-xs"><Github size={14} /> GitHub</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-9 !px-3 !py-1.5 text-xs"><ExternalLink size={14} /> Live demo</a>}
          {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !min-h-9 !px-3 !py-1.5 text-xs"><LinkIcon size={14} /> Demo URL</a>}
          {!project.liveUrl && <span className="text-xs text-muted">Live demo unavailable</span>}
          {!project.demoUrl && <span className="text-xs text-muted">Demo URL unavailable</span>}
        </div>

        <nav aria-label="Project preview navigation" className="mt-4 flex items-center justify-between gap-2 border-t border-line pt-3">
          <button type="button" onClick={() => onSelect(previous)} className="inline-flex min-w-0 items-center gap-2 text-left text-xs font-medium text-muted hover:text-cyan">
            <ArrowLeft size={15} className="shrink-0" /><span><span className="block text-[10px]">Previous</span><span className="block truncate text-fg">{previous.title}</span></span>
          </button>
          <button type="button" onClick={() => onSelect(next)} className="inline-flex min-w-0 items-center gap-2 text-right text-xs font-medium text-muted hover:text-cyan">
            <span><span className="block text-[10px]">Next project</span><span className="block truncate text-fg">{next.title}</span></span><ArrowRight size={15} className="shrink-0" />
          </button>
        </nav>
      </section>
    </div>
  );
}
