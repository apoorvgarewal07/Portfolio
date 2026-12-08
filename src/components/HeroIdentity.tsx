import { motion, useReducedMotion } from 'motion/react';
import { SquigglyText } from './SquigglyText';

/**
 * Left-middle hero identity block harmonized with Mochi-Puff's Sakura & Studio palette.
 */
export function HeroIdentity() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      className="hero-identity"
      aria-label="Profile introduction"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <h1 className="hero-headline">
        <span className="hero-greeting">Hi, I&apos;m</span>
        <SquigglyText
          as="span"
          className="hero-name"
          steps={5}
          stepDuration={80}
          scale={[6, 8]}
          baseFrequency={0.02}
          numOctaves={3}
        >
          Apoorv Garewal
        </SquigglyText>
      </h1>
      <p className="hero-subtitle">Information Technology Student</p>
      <p className="hero-role">AI/ML developer</p>
    </motion.section>
  );
}
