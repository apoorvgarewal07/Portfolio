import { motion, useReducedMotion } from 'motion/react';

const ACADEMIC_FOCUS = [
  'Information Technology',
  'Artificial Intelligence & Machine Learning',
  'Generative AI & AI Agents',
  'Software Engineering & System Architecture',
  'Open Source & Problem Solving',
];

/**
 * Level 5 Education section detailing undergraduate studies at Acropolis Institute of Technology and Research.
 */
export function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      data-level-interactive="true"
      aria-labelledby="education-heading"
      className="portfolio-level level-section"
    >
      <motion.div
        className="section-container"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="section-header">
          <span className="section-eyebrow">04 · Education</span>
          <h2 id="education-heading" className="section-heading">
            Academic <span className="section-heading-accent">foundation</span>
          </h2>
        </header>

        <article className="surface-card education-card">
          <div className="education-main">
            <span className="education-badge">Undergraduate</span>
            <h3 className="education-school">
              Acropolis Institute of Technology and Research
            </h3>
            <p className="education-program">
              Information Technology Undergraduate
            </p>
            <p className="education-desc">
              Focused on understanding how software systems work internally, designing scalable
              architectures, and building intelligent applications across Artificial Intelligence,
              Machine Learning, Generative AI, and search systems.
            </p>
          </div>

          <div className="education-aside">
            <h4 className="surface-card-title">Areas of Study &amp; Exploration</h4>
            <ul className="focus-bullet-list">
              {ACADEMIC_FOCUS.map((area) => (
                <li key={area} className="focus-bullet-item">
                  <span className="focus-bullet-dot" aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </motion.div>
    </section>
  );
}
