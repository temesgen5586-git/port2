'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { ProjectPreviewDialog } from '@/components/projects/ProjectPreviewDialog';
import { SectionIntro } from '@/components/home/SectionIntro';
import { Icon } from '@/components/ui/Icon';
import { projects } from '@/data/projects';
import type { Project } from '@/types/portfolio';

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closePreview = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" aria-labelledby="featured-title" className="page-wrap scroll-mt-24 py-8 sm:py-10">
      <div className="relative">
        <SectionIntro headingId="featured-title" label="My Projects" title="Featured Projects" description="A collection of my latest and featured projects." className="!mb-6" />
        <Link href="/projects" className="btn-ghost mx-auto mb-6 flex w-fit md:absolute md:right-0 md:top-1 md:mx-0 md:mb-0">View All Projects <Icon name="arrow" size={15} /></Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2" aria-label="Featured projects">
        {projects.map((p, i) => (
          <li key={p.slug} className="h-full">
            <ProjectCard project={p} priority={i < 2} onPreview={() => setSelectedProject(p)} />
          </li>
        ))}
      </ul>
      {selectedProject && (() => {
        const index = projects.findIndex((project) => project.slug === selectedProject.slug);
        const previous = projects[(index - 1 + projects.length) % projects.length] ?? selectedProject;
        const next = projects[(index + 1) % projects.length] ?? selectedProject;
        return <ProjectPreviewDialog project={selectedProject} previous={previous} next={next} onClose={closePreview} onSelect={setSelectedProject} />;
      })()}
    </section>
  );
}
