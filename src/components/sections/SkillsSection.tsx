import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Wrench } from 'lucide-react';
import { SkillCategory, skillCategories, skillsData } from '../../data/skills';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategory>('All');
  const reducedMotion = usePrefersReducedMotion();

  const filtered =
    selected === 'All' ? skillsData : skillsData.filter((skill) => skill.category === selected);

  return (
    <section id="skills" className="border-t border-[var(--border-subtle)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Skills"
            title="Core stack & creative tools."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-[var(--border-subtle)] bg-cream/80 p-1"
          >
            {skillCategories.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'text-[var(--btn-primary-text)]' : 'text-muted hover:text-charcoal'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--btn-primary-bg)]"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul
          layout={!reducedMotion}
          className="mt-8 flex flex-wrap gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, index) => {
              const Icon = skill.category === 'Core & Web' ? Code2 : Wrench;
              return (
                <motion.li
                  key={skill.name}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.02 }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-cream px-5 py-3 text-sm font-medium text-charcoal shadow-sm transition-colors hover:border-rose-muted hover:bg-rose-dusty/15"
                >
                  <Icon className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                  <span>{skill.name}</span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
