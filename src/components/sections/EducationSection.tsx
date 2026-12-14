import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../../data/education';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';

export function EducationSection() {
  const reducedMotion = usePrefersReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <section
      id="education"
      className="border-t border-[var(--border-subtle)] bg-beige-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation."
          description="Chronological progression from school fundamentals and a Computer Engineering Diploma to undergraduate engineering."
        />

        <div ref={timelineRef} className="relative mt-12 pl-7 sm:pl-10">
          {/* Static subtle guide track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[1.5px] bg-[var(--border-subtle)] sm:left-3.5"
          />
          {/* Scroll-driven animated progress line */}
          <motion.div
            aria-hidden="true"
            style={
              reducedMotion
                ? undefined
                : { scaleY: lineScaleY, transformOrigin: 'top center' }
            }
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-rose-deep via-rose-muted to-rose-dusty sm:left-3.5"
          />

          <ol className="space-y-8">
            {educationData.map((edu, index) => (
              <motion.li
                key={edu.id}
                initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <motion.span
                  aria-hidden="true"
                  initial={reducedMotion ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: index * 0.08 }}
                  className={`absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                    edu.status === 'Current'
                      ? 'border-rose-deep bg-rose-dusty'
                      : 'border-rose-muted bg-cream'
                  }`}
                />

                <motion.article
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-3xl border border-[var(--border-subtle)] bg-cream p-6 shadow-sm transition-shadow hover:border-rose-muted hover:shadow-editorial sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                          edu.status === 'Current'
                            ? 'bg-rose-dusty/35 text-charcoal'
                            : 'bg-beige-secondary text-muted'
                        }`}
                      >
                        <GraduationCap className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                        {edu.duration}
                      </span>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                        {edu.qualification}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-rose-deep">{edu.institution}</p>
                    </div>

                    <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5 text-rose-muted" aria-hidden="true" />
                      {edu.location}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-sm leading-relaxed text-muted">
                    {edu.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-muted"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
