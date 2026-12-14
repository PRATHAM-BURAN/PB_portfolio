import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { CertificateItem, certificatesData } from '../../data/certificates';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { Modal } from '../ui/Modal';
import { SectionHeading } from '../ui/SectionHeading';

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="certificates"
      className="border-t border-[var(--border-subtle)] bg-beige-secondary/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title="Verified credentials."
          description="Industry certifications validating cloud and generative AI capabilities."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificatesData.map((cert) => (
            <motion.article
              key={cert.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-cream p-7 shadow-sm transition-colors hover:border-rose-muted hover:shadow-editorial"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-dusty/30 px-3 py-1 text-xs font-semibold text-charcoal">
                    <Award className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-medium text-muted">{cert.date}</span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{cert.summary}</p>
                {cert.credentialId && (
                  <p className="mt-3 text-xs text-muted">
                    Serial / ID:{' '}
                    <span className="font-mono font-medium text-charcoal">
                      {cert.credentialId}
                    </span>
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-xs font-medium text-[var(--btn-primary-text)] transition-opacity hover:opacity-90"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>View Credential Details</span>
                </button>

                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 text-xs font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/20"
                  >
                    <span>Verify on LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <Modal
        open={selectedCert !== null}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.title ?? ''}
        subtitle={selectedCert ? `${selectedCert.issuer} • ${selectedCert.date}` : undefined}
      >
        {selectedCert && (
          <div className="space-y-5">
            {selectedCert.previewImage ? (
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-beige-warm/50">
                <img
                  src={selectedCert.previewImage}
                  alt={`${selectedCert.title} issued by ${selectedCert.issuer}`}
                  className="max-h-[420px] w-full object-contain"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-beige-warm/70 p-6 text-center">
                <Award className="mx-auto h-10 w-10 text-rose-deep" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep">
                  {selectedCert.category}
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold text-charcoal">
                  {selectedCert.title}
                </p>
                <p className="mt-1 text-sm text-muted">
                  Issued by {selectedCert.issuer} ({selectedCert.date})
                </p>
              </div>
            )}

            <p className="text-sm leading-relaxed text-muted">{selectedCert.summary}</p>

            {selectedCert.credentialId && (
              <p className="text-xs text-muted">
                Credential ID:{' '}
                <span className="font-mono font-medium text-charcoal">
                  {selectedCert.credentialId}
                </span>
              </p>
            )}

            {(selectedCert.verificationUrl || selectedCert.previewImage) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {selectedCert.previewImage && (
                  <a
                    href={selectedCert.previewImage}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-cream px-5 text-sm font-medium text-charcoal transition-colors hover:border-rose-muted"
                  >
                    <span>Open Full Certificate</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {selectedCert.verificationUrl && (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-sm font-medium text-[var(--btn-primary-text)]"
                  >
                    <span>Open Verification Profile</span>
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
