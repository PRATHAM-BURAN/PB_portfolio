import { motion } from 'framer-motion';
import { BookOpen, Code2, Sparkles, Video } from 'lucide-react';
import { currentlyLearningData } from '../../data/learning';
import { personalData } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="about" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Secondary Formal Portrait with Masked Reveal */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 28, clipPath: 'inset(8% 0% 0% 0% round 2rem)' }
            }
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:sticky lg:top-24"
          >
            <div className="rounded-[2rem] border border-[var(--border-subtle)] bg-cream p-3 shadow-editorial">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-beige-secondary">
                <img
                  src={personalData.portraits.about.src}
                  alt={personalData.portraits.about.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="px-3 pb-2 pt-4">
                <p className="font-serif text-lg font-semibold text-charcoal">
                  {personalData.fullName}
                </p>
                <p className="mt-0.5 text-xs text-muted">{personalData.institution}</p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Story + Interests + Currently Learning */}
          <div>
            <SectionHeading
              eyebrow="About Me"
              title="Engineering clarity paired with visual storytelling."
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 space-y-4 text-base leading-relaxed text-muted"
            >
              {personalData.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-cream px-5 py-4 font-serif text-base italic text-charcoal"
              >
                “{personalData.oneLiner}”
              </motion.p>
            </motion.div>

            {/* Technical & Creative Interests */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-cream p-5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <Code2 className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                  <h3>Technical Interests</h3>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {personalData.technicalInterests.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--border-subtle)] bg-beige-secondary/65 px-3 py-1 text-xs font-medium text-charcoal transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-cream p-5"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <Video className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                  <h3>Creative Interests</h3>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {personalData.creativeInterests.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[var(--border-subtle)] bg-rose-dusty/20 px-3 py-1 text-xs font-medium text-charcoal transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Currently Learning */}
            <div id="learning" className="mt-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Currently Exploring</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {currentlyLearningData.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.08 * idx }}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-cream/90 p-4 transition-colors hover:border-rose-muted"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-deep">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Focus</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold text-charcoal">{item.topic}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.focus}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
