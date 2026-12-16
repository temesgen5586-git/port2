'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { SkillTabs } from '@/components/skills/SkillTabs';
import { projectCategories, projects } from '@/data/projects';

type Category = (typeof projectCategories)[number];

export function ProjectGallery() {
  const [category, setCategory] = useState<Category>('All');
  const reduce = useReducedMotion();
  const visible = category === 'All' ? projects : projects.filter((p) => p.category === category);
  const counts: Record<string, number> = { All: projects.length };
  for (const c of projectCategories) if (c !== 'All') counts[c] = projects.filter((p) => p.category === c).length;

  return (
    <div className="space-y-4">
      <SkillTabs label="Project category" options={projectCategories} value={category} onChange={setCategory} counts={counts} />
      <p className="sr-only" aria-live="polite">Showing {visible.length} projects.</p>
      <ul className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => (
            <motion.li key={project.slug} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <ProjectCard project={project} priority={index < 2} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
