import { motion, useReducedMotion } from 'motion/react';

const PENDING_CREDENTIAL_SLOTS = [
  {
    slotLabel: 'Pending Entry · 01',
    placeholderTitle: 'Certification title pending',
    detail: 'Ready to add issuing organization, completion date, and verification link.',
  },
  {
    slotLabel: 'Pending Entry · 02',
    placeholderTitle: 'Certification title pending',
    detail: 'Ready to add specialization, badge credential ID, or coursework details.',
  },
];

/**
 * Level 6 Certifications section with honest pending placeholders until credentials are supplied.
 */
export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      data-level-interactive="true"
      aria-labelledby="certifications-heading"
      className="portfolio-level level-section"
    >
      <motion.div
        className="section-container"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="section-header section-header-row">
          <div>
            <span className="section-eyebrow">05 · Certifications</span>
            <h2 id="certifications-heading" className="section-heading">
              Credentials &amp; <span className="section-heading-accent">continuous</span> learning
            </h2>
          </div>
          <a
            href="https://github.com/apoorvgarewal07"
            className="section-ext-link"
          >
            <span>View GitHub</span>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M8 7h9v9" />
            </svg>
          </a>
        </header>

        <div className="cert-grid">
          {PENDING_CREDENTIAL_SLOTS.map((slot) => (
            <article key={slot.slotLabel} className="surface-card cert-card cert-card-pending">
              <span className="cert-slot-badge">{slot.slotLabel}</span>
              <h3 className="cert-title">{slot.placeholderTitle}</h3>
              <p className="cert-detail">{slot.detail}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
