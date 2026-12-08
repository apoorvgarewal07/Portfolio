import { motion, useReducedMotion } from 'motion/react';

interface ProjectEntry {
  name: string;
  domain: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

const PROJECTS: ProjectEntry[] = [
  {
    name: 'PageWise AI',
    domain: 'Enterprise Document Intelligence',
    summary:
      'An enterprise document intelligence platform built with contextual retrieval and verifiable page-level citations for accurate question answering over large document collections.',
    highlights: [
      'Contextual retrieval architecture',
      'Verifiable page-level citations',
      'RAG & hybrid semantic search',
    ],
    stack: ['Python', 'FastAPI', 'LLM Integration', 'Embeddings', 'Hybrid Search'],
  },
  {
    name: 'TraceX',
    domain: 'Blockchain Forensics',
    summary:
      'A blockchain forensics platform engineered for multi-hop cryptocurrency fund-flow tracking, enabling structured investigation of complex transaction trails.',
    highlights: [
      'Multi-hop fund-flow tracking',
      'Graph-backed transaction tracing',
      'Forensic path investigation',
    ],
    stack: ['Python', 'Neo4j', 'PostgreSQL', 'Docker', 'JavaScript'],
  },
];

/**
 * Level 4 Projects showcase section featuring PageWise AI and TraceX.
 */
export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="project"
      data-level-interactive="true"
      aria-labelledby="project-heading"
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
            <span className="section-eyebrow">03 · Projects</span>
            <h2 id="project-heading" className="section-heading">
              Selected <span className="section-heading-accent">engineering</span> builds
            </h2>
          </div>
          <a
            href="https://github.com/apoorvgarewal07"
            className="section-ext-link"
          >
            <span>GitHub Profile</span>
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

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.name} className="surface-card project-card">
              <div className="project-card-top">
                <span className="project-domain">{project.domain}</span>
                <h3 className="project-title">{project.name}</h3>
              </div>
              <p className="project-summary">{project.summary}</p>
              <ul className="focus-bullet-list" aria-label={`${project.name} highlights`}>
                {project.highlights.map((point) => (
                  <li key={point} className="focus-bullet-item">
                    <span className="focus-bullet-dot" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <ul className="chip-list" aria-label={`${project.name} technologies`}>
                {project.stack.map((tech) => (
                  <li key={tech} className="surface-chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
