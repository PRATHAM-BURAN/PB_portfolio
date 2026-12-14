import { motion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { ExperienceItem, leadershipData, workExperienceData } from '../../data/experience';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';

function TimelineColumn({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: typeof Briefcase;
  items: ExperienceItem[];
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div>
      <div className="mb-6 flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-rose-dusty/30 text-rose-deep">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-2xl font-semibold text-charcoal">{title}</h3>
      </div>

      <ol className="space-y-5">
        {items.map((item, idx) => (
          <motion.li
            key={item.id}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reducedMotion ? undefined : { y: -3 }}
            className="rounded-3xl border border-[var(--border-subtle)] bg-cream p-6 transition-all hover:border-rose-muted hover:shadow-editorial"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-beige-secondary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-rose-deep">
                  {item.type}
                </span>
                <h4 className="mt-2.5 text-base font-semibold text-charcoal sm:text-lg">
                  {item.role}
                </h4>
                <p className="text-sm font-medium text-rose-deep">{item.organization}</p>
              </div>
              <div className="text-right text-xs text-muted">
                <p className="font-medium text-charcoal/80">{item.duration}</p>
                <p className="mt-0.5">{item.location}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
              {item.responsibilities.map((res, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-muted"
                  />
                  <span>{res}</span>
                </li>
              ))}
            </ul>

            {item.technologies && item.technologies.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-beige-secondary/60 px-2.5 py-0.5 text-[11px] font-medium text-charcoal"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] bg-beige-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience & Leadership"
          title="Practical work & student communities."
          description="Hands-on industry exposure paired with active leadership across technical and media cells."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-10">
          <TimelineColumn
            title="Industry & Simulations"
            icon={Briefcase}
            items={workExperienceData}
          />
          <TimelineColumn
            title="Leadership & Activities"
            icon={Users}
            items={leadershipData}
          />
        </div>
      </div>
    </section>
  );
}
