import { Suspense, lazy, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Film,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { personalData } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { MagneticWrapper } from '../ui/MagneticButton';

const AmbientSculpture = lazy(() =>
  import('../three/AmbientSculpture').then((m) => ({ default: m.AmbientSculpture }))
);

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

  const quickLinks = [
    { href: personalData.githubUrl, label: 'GitHub', icon: Github, external: true },
    { href: personalData.linkedinUrl, label: 'LinkedIn', icon: Linkedin, external: true },
    { href: personalData.creativeUrl, label: 'PRTHM FX', icon: Film, external: true },
    { href: personalData.whatsappHref, label: 'WhatsApp', icon: MessageCircle, external: true },
    { href: `mailto:${personalData.email}`, label: 'Email', icon: Mail, external: false },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="paper-grain relative overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-16 lg:pt-20"
    >
      {/* Subtle dusty-rose radial ambient glow with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rose-dusty/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-rose-muted/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.85fr] lg:gap-14">
          {/* Editorial Copy Column */}
          <div>
            <motion.div
              {...fadeUp(0.05)}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-cream/85 px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-rose-deep" aria-hidden="true" />
              <span>{personalData.designation}</span>
              <span className="text-rose-muted" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                Pune &amp; Kolhapur
              </span>
            </motion.div>

            {/* Masked line-by-line hero display title */}
            <h1 className="mt-6 font-serif text-5xl font-semibold uppercase tracking-[-0.02em] text-charcoal sm:text-6xl lg:text-[4.5rem] lg:leading-[0.98]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  Pratham
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-rose-deep"
                  initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  Buran
                </motion.span>
              </span>
            </h1>

            <motion.p
              {...fadeUp(0.28)}
              className="mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-charcoal/90 sm:text-xl"
            >
              “{personalData.headline}”
            </motion.p>

            <motion.p
              {...fadeUp(0.34)}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted"
            >
              {personalData.intro}
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticWrapper>
                <motion.a
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  href="#projects"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-medium text-[var(--btn-primary-text)] shadow-editorial transition-transform hover:-translate-y-0.5"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </MagneticWrapper>

              <MagneticWrapper>
                <motion.button
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-cream px-6 py-3 text-sm font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/20"
                >
                  <FileText className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                  <span>View / Save Resume</span>
                </motion.button>
              </MagneticWrapper>
            </motion.div>

            {/* Staggered Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              {quickLinks.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer noopener' : undefined}
                    aria-label={item.label}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.46 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={reducedMotion ? undefined : { y: -2 }}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-cream/75 px-3.5 text-xs font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/20"
                  >
                    <Icon className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Editorial Portrait Frame + Scroll Parallax + Subtle 3D Geometry */}
          <motion.div
            style={reducedMotion ? undefined : { y: portraitY }}
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.95, clipPath: 'inset(6% 0% 6% 0% round 2rem)' }
            }
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:max-w-md"
          >
            <Suspense fallback={null}>
              <AmbientSculpture />
            </Suspense>

            <div className="relative rounded-[2rem] border border-[var(--border-subtle)] bg-cream p-3 shadow-editorial">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-beige-secondary">
                <img
                  src={personalData.portraits.hero.src}
                  alt={personalData.portraits.hero.alt}
                  {...({ fetchpriority: 'high' } as Record<string, string>)}
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1515]/55 via-transparent to-transparent"
                />
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/20 bg-cream/90 px-4 py-2.5 backdrop-blur-md"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-deep">
                      ISBM COE • Pune
                    </p>
                    <p className="text-xs font-medium text-charcoal">
                      {personalData.oneLiner.slice(0, 44)}…
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex justify-center lg:mt-16"
        >
          <a
            href="#about"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-charcoal"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="float-gentle h-4 w-4 text-rose-deep" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
