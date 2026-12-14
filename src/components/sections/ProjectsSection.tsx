import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Film, Github, Sparkles } from 'lucide-react';
import { personalData } from '../../data/personal';
import {
  ProjectCategory,
  ProjectItem,
  projectCategories,
  projectsData,
} from '../../data/projects';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Modal } from '../ui/Modal';
import { SectionHeading } from '../ui/SectionHeading';

function ProjectVisualCover({ project }: { project: ProjectItem }) {
  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-gradient-to-br from-beige-secondary via-cream to-rose-dusty/35 p-6">
      {/* Subtle architectural geometric SVG motif per project */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 180"
        className="h-full w-full opacity-80 transition-transform duration-500 group-hover:scale-105"
      >
        <defs>
          <pattern id={`grid-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#grid-${project.id})`} className="text-rose-deep" />
        <circle
          cx="250"
          cy="48"
          r="56"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          className="text-rose-deep"
        />
        <circle
          cx="250"
          cy="48"
          r="32"
          fill="currentColor"
          fillOpacity="0.12"
          className="text-rose-dusty"
        />
        <rect
          x="24"
          y="34"
          width="116"
          height="78"
          rx="12"
          fill="var(--bg-surface)"
          fillOpacity="0.88"
          stroke="currentColor"
          strokeOpacity="0.24"
          className="text-rose-muted"
        />
        <line
          x1="40"
          y1="56"
          x2="112"
          y2="56"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-rose-deep"
        />
        <line
          x1="40"
          y1="72"
          x2="96"
          y2="72"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-charcoal"
        />
        <line
          x1="40"
          y1="86"
          x2="84"
          y2="86"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="2"
          strokeLinecap="round"
          className="text-charcoal"
        />
      </svg>

      <div className="absolute left-4 top-4 rounded-full border border-[var(--border-subtle)] bg-cream/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-rose-deep backdrop-blur-sm">
        {project.accentLabel}
      </div>
      <div className="absolute bottom-3 left-4 right-4 truncate text-right font-serif text-lg font-semibold text-charcoal/85">
        {project.title}
      </div>
    </div>
  );
}

interface GitHubSummary {
  publicRepos: number;
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [ghSummary, setGhSummary] = useState<GitHubSummary | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${personalData.githubUsername}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGhSummary({ publicRepos: data.public_repos });
        }
      })
      .catch(() => {
        // Silent graceful fallback if offline or rate-limited
      });
    return () => controller.abort();
  }, []);

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Projects"
            title="Real builds shipped & open-sourced."
            description="All software projects from GitHub alongside hardware, Diploma capstone, and robotics competition builds."
          />

          <div
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-cream/80 p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${active ? 'text-[var(--btn-primary-text)]' : 'text-muted hover:text-charcoal'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--btn-primary-bg)]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.article
                key={project.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={reducedMotion ? undefined : { y: -5 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-cream transition-colors hover:border-rose-muted hover:shadow-editorial-hover"
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="w-full text-left focus-visible:outline-offset-[-4px]"
                  aria-label={`Open case study for ${project.title}`}
                >
                  <ProjectVisualCover project={project} />
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3 text-xs text-muted">
                    <span className="shrink-0 font-medium text-rose-deep">{project.category}</span>
                    <span className="truncate text-right">{project.status}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-charcoal">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="text-left transition-colors hover:text-rose-deep"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="mt-1 text-xs font-medium text-charcoal/75">{project.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-beige-secondary/60 px-2.5 py-0.5 text-[11px] font-medium text-charcoal"
                      >
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 4 && (
                      <li className="rounded-full bg-beige-secondary/60 px-2.5 py-0.5 text-[11px] text-muted">
                        +{project.technologies.length - 4}
                      </li>
                    )}
                  </ul>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-charcoal transition-colors hover:text-rose-deep"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 text-xs font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/20"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Code</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          aria-label={`Open live deployment for ${project.title}`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-3 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Creative Portfolio & Live GitHub Summary Strip */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <a
            href={personalData.creativeUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-[var(--border-subtle)] bg-cream p-6 transition-all hover:border-rose-muted hover:shadow-editorial"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-dusty/30 text-rose-deep">
                <Film className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-deep">
                  Creative Side — PRTHM FX
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-charcoal">
                  Video Editing &amp; Visual Storytelling Portfolio
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Explore reels, aftermovies, color grading &amp; VFX edits at prthm-fx.vercel.app
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose-deep"
              aria-hidden="true"
            />
          </a>

          <a
            href={personalData.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="group flex items-center justify-between gap-4 rounded-3xl border border-[var(--border-subtle)] bg-cream p-6 transition-all hover:border-rose-muted hover:shadow-editorial"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-beige-secondary text-charcoal">
                <Github className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-deep">
                  Open Source Activity
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-charcoal">
                  github.com/{personalData.githubUsername}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {ghSummary
                    ? `${ghSummary.publicRepos} public repositories — full-stack apps, AI experiments & client builds.`
                    : 'View all public repositories, source code, and recent builds on GitHub.'}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-5 w-5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose-deep"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      <Modal
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        title={activeProject?.title ?? ''}
        subtitle={activeProject ? `${activeProject.category} • ${activeProject.status}` : undefined}
      >
        {activeProject && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-beige-secondary/45 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-rose-deep">
                Role
              </p>
              <p className="mt-1 text-sm font-medium text-charcoal">{activeProject.role}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-beige-warm/55 p-5">
                <h2 className="font-serif text-lg font-semibold text-charcoal">Problem Statement</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {activeProject.problemStatement}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-rose-dusty/15 p-5">
                <h2 className="font-serif text-lg font-semibold text-charcoal">Proposed Solution</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {activeProject.proposedSolution}
                </p>
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-charcoal">
                <Sparkles className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                <span>Key Features</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {activeProject.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-deep"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Technology Stack
              </h2>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-beige-secondary/75 px-3 py-1 text-xs font-medium text-charcoal"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {(activeProject.githubUrl || activeProject.liveUrl) && (
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-cream px-5 text-sm font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/20"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-sm font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                  >
                    <span>Visit Live Deployment</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
