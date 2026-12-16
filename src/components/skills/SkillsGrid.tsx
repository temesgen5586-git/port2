'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { skillCategories, skills } from '@/data/skills';
import { TechIcon } from '@/components/ui/TechIcon';
import { cn } from '@/lib/cn';
import { SkillCard } from './SkillCard';
import { SkillTabs } from './SkillTabs';

const CATEGORY_OPTIONS = ['All', ...skillCategories] as const;
type CategoryOption = (typeof CATEGORY_OPTIONS)[number];
const VIEW_LABELS = { bento: 'Bento grid', compact: 'Compact icons', detailed: 'Detailed cards', overview: 'Stack overview' } as const;
type ViewKey = keyof typeof VIEW_LABELS;
const VIEW_OPTIONS = Object.values(VIEW_LABELS);
const keyFor = (label: string) => (Object.keys(VIEW_LABELS) as ViewKey[]).find((k) => VIEW_LABELS[k] === label) ?? 'bento';

export function SkillsGrid() {
  const [category, setCategory] = useState<CategoryOption>('All');
  const [view, setView] = useState<ViewKey>('bento');
  const reduce = useReducedMotion();

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: skills.length };
    for (const cat of skillCategories) c[cat] = skills.filter((s) => s.category === cat).length;
    return c;
  }, []);
  const visible = category === 'All' ? skills : skills.filter((s) => s.category === category);

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <SkillTabs label="Skill category" options={CATEGORY_OPTIONS} value={category} onChange={setCategory} counts={counts} />
        <SkillTabs label="Layout" options={VIEW_OPTIONS} value={VIEW_LABELS[view]} onChange={(label) => setView(keyFor(label))} />
      </div>
      <p className="sr-only" aria-live="polite">Showing {visible.length} technologies{category === 'All' ? '' : ` in ${category}`}, {VIEW_LABELS[view]} view.</p>

      <AnimatePresence mode="wait">
        <motion.div key={`${category}-${view}`} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
          {view === 'overview' ? (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {(category === 'All' ? skillCategories : [category as (typeof skillCategories)[number]]).map((cat) => (
                <section key={cat} aria-label={cat} className="surface p-4">
                  <h3 className="mb-2 flex items-center justify-between text-base font-bold text-fg">{cat}<span className="text-xs font-medium text-muted">{counts[cat]} technologies</span></h3>
                  <ul className="space-y-1.5">
                    {skills.filter((s) => s.category === cat).map((s) => (
                      <li key={s.name} className="flex items-center gap-3 text-sm text-fg"><TechIcon icon={s.icon} name={s.name} size={20} className="!rounded-lg !p-1.5" />{s.name}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <ul className={cn('grid gap-4', view === 'bento' && 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4', view === 'compact' && 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8', view === 'detailed' && 'grid-cols-1 lg:grid-cols-2')}>
              {visible.map((s) => (
                <li key={s.name}><SkillCard skill={s} view={view} /></li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
