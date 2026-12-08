import { motion, useReducedMotion } from 'motion/react';

interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    description: 'Core programming languages for systems, modeling, and web engineering.',
    items: ['Python', 'C++', 'JavaScript'],
  },
  {
    category: 'AI, ML & Generative AI',
    description: 'Model integration, retrieval pipelines, and intelligent search systems.',
    items: [
      'PyTorch',
      'Scikit-learn',
      'Generative AI',
      'AI Agents',
      'LLM Integration',
      'RAG Pipelines',
      'Embeddings',
      'Semantic Search',
      'Hybrid Search',
    ],
  },
  {
    category: 'Backend, Data & Infrastructure',
    description: 'APIs, relational and graph databases, and containerized deployment.',
    items: ['FastAPI', 'PostgreSQL', 'Neo4j', 'Docker', 'System Architecture', 'Open Source'],
  },
];

/**
 * Level 3 Skills section organized by engineering domain.
 */
export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      data-level-interactive="true"
      aria-labelledby="skills-heading"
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
          <span className="section-eyebrow">02 · Skills</span>
          <h2 id="skills-heading" className="section-heading">
            Technical stack &amp; <span className="section-heading-accent">AI systems</span> toolkit
          </h2>
        </header>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.category} className="surface-card skills-card">
              <h3 className="surface-card-title">{group.category}</h3>
              <p className="skills-card-desc">{group.description}</p>
              <ul className="chip-list" aria-label={group.category}>
                {group.items.map((skill) => (
                  <li key={skill} className="surface-chip">
                    {skill}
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
