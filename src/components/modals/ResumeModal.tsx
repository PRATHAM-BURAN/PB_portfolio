import { Printer } from 'lucide-react';
import { certificatesData } from '../../data/certificates';
import { educationData } from '../../data/education';
import { leadershipData, workExperienceData } from '../../data/experience';
import { personalData } from '../../data/personal';
import { projectsData } from '../../data/projects';
import { skillsData } from '../../data/skills';
import { Modal } from '../ui/Modal';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Curriculum Vitae"
      subtitle="Verified Summary • Print or Save as PDF"
      maxWidthClass="max-w-[54rem]"
    >
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-beige-secondary/50 px-4 py-3">
        <p className="text-xs text-muted">
          Generated directly from verified portfolio records. Use Save as PDF in your print dialog.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-4 text-xs font-medium text-[var(--btn-primary-text)]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <div className="printable-resume space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-cream p-6 text-charcoal sm:p-8">
        {/* Header */}
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">{personalData.fullName}</h2>
          <p className="mt-1 text-sm font-medium text-rose-deep">
            {personalData.designation} • {personalData.institution}
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
            <span>{personalData.email}</span>
            <span>{personalData.phoneDisplay}</span>
            <span>Pune &amp; Kolhapur, Maharashtra</span>
            <span>github.com/{personalData.githubUsername}</span>
          </p>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rose-deep">Education</h3>
          <ul className="mt-2.5 space-y-2.5">
            {educationData.map((edu) => (
              <li key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <div>
                  <span className="font-semibold">{edu.qualification}</span> —{' '}
                  <span className="text-muted">{edu.institution}</span>
                </div>
                <span className="text-xs text-muted">{edu.duration}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Experience */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rose-deep">Experience</h3>
          <ul className="mt-2.5 space-y-3">
            {workExperienceData.map((exp) => (
              <li key={exp.id} className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">
                    {exp.role} — {exp.organization}
                  </span>
                  <span className="text-xs text-muted">{exp.duration}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {exp.responsibilities.join(' ')}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Projects */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rose-deep">
            Selected Projects
          </h3>
          <ul className="mt-2.5 space-y-2.5">
            {projectsData.slice(0, 5).map((proj) => (
              <li key={proj.id} className="text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">
                    {proj.title} — <span className="font-normal text-muted">{proj.tagline}</span>
                  </span>
                  <span className="text-xs text-muted">{proj.technologies.slice(0, 3).join(', ')}</span>
                </div>
                <p className="mt-0.5 text-xs text-muted">{proj.description}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Skills & Certifications */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rose-deep">
              Technical Skills
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {skillsData.map((s) => s.name).join(' • ')}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-rose-deep">
              Certifications &amp; Leadership
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-muted">
              {certificatesData.map((c) => (
                <li key={c.id}>
                  <strong className="text-charcoal">{c.title}</strong> ({c.issuer}, {c.date})
                </li>
              ))}
              {leadershipData.slice(0, 3).map((l) => (
                <li key={l.id}>
                  {l.role}, {l.organization}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
