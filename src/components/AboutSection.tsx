import { motion, useReducedMotion } from 'motion/react';

const TOOLKIT_ITEMS = [
  'Python',
  'C++',
  'JavaScript',
  'FastAPI',
  'PyTorch',
  'Scikit-learn',
  'PostgreSQL',
  'Neo4j',
  'Docker',
];

const CORE_PRACTICES = ['Embeddings', 'Semantic Search', 'LLM Integration'];

const CURRENT_FOCUS = [
  'Generative AI',
  'AI Agents',
  'Machine Learning',
  'Intelligent Search Systems',
  'Scalable Software Engineering',
];

/**
 * Level 2 editorial About Me section presenting background, projects, toolkit, and focus areas.
 */
export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      data-level-interactive="true"
      aria-labelledby="about-heading"
      className="portfolio-level level-about"
    >
      <motion.div
        className="about-container"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="about-header">
          <span className="about-eyebrow">01 · About Me</span>
          <h2 id="about-heading" className="about-heading">
            Engineering intelligent systems from{' '}
            <span className="about-heading-accent">architecture</span> to application
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-prose">
            <p>
              I&apos;m <strong>Apoorv Garewal</strong>, an Information Technology undergraduate at{' '}
              <strong>Acropolis Institute of Technology and Research</strong>, passionate about
              building intelligent software that solves real-world problems.
            </p>
            <p>
              My primary interests lie at the intersection of{' '}
              <strong>
                Artificial Intelligence, Machine Learning, Generative AI, and Software Engineering
              </strong>
              . I enjoy going beyond experimenting with models — understanding how systems work
              internally, designing their architecture, and turning ideas into functional
              applications.
            </p>
            <p>
              I&apos;ve worked on projects involving{' '}
              <strong>
                LLM-powered applications, Retrieval-Augmented Generation (RAG), hybrid search
                systems, and blockchain forensics
              </strong>
              . From developing <strong>PageWise AI</strong>, an enterprise document intelligence
              platform with contextual retrieval and page-level citations, to building{' '}
              <strong>TraceX</strong>, a blockchain forensics platform for multi-hop
              cryptocurrency fund-flow tracking, I enjoy tackling technically challenging problems.
            </p>
            <p>
              I believe great engineering comes from curiosity, experimentation, and continuous
              learning. I&apos;m always exploring new technologies, contributing to open source,
              solving problems, and looking for opportunities to collaborate with people building
              impactful technology.
            </p>
          </div>

          <aside className="about-sidebar" aria-label="Technical toolkit and current focus">
            <div className="about-panel">
              <h3 className="about-panel-title">Technical Toolkit</h3>
              <ul className="about-chip-list" aria-label="Languages, frameworks, and databases">
                {TOOLKIT_ITEMS.map((item) => (
                  <li key={item} className="about-chip">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="about-panel-sub">
                Alongside hands-on experience with{' '}
                <span>{CORE_PRACTICES.join(', ')}</span>.
              </p>
            </div>

            <div className="about-panel">
              <h3 className="about-panel-title">Currently Focused On</h3>
              <ul className="about-focus-list">
                {CURRENT_FOCUS.map((topic) => (
                  <li key={topic} className="about-focus-item">
                    <span className="about-focus-dot" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </motion.div>
    </section>
  );
}
