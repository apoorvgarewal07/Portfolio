import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { HeroIdentity } from './HeroIdentity';
import { AboutSection } from './AboutSection';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { EducationSection } from './EducationSection';
import { CertificationsSection } from './CertificationsSection';
import { PortfolioDock } from './PortfolioDock';

const LEVEL_IDS = [
  'home',
  'about',
  'skills',
  'project',
  'education',
  'certifications',
] as const;

/**
 * Multi-level scrollable portfolio coordinating Home, About, Skills, Project, Education, Certifications, and Dock navigation.
 */
export function PortfolioApp() {
  const [activeHref, setActiveHref] = useState('#home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateActiveLevel = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      let bestId = 'home';
      let bestVisibleHeight = -1;

      for (const id of LEVEL_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(rect.bottom, vh) - Math.max(rect.top, 0)
        );
        if (visibleHeight > bestVisibleHeight) {
          bestVisibleHeight = visibleHeight;
          bestId = id;
        }
      }

      if (bestVisibleHeight > 0) {
        setActiveHref(`#${bestId}`);
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveLevel);
    };

    updateActiveLevel();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const handleNavigate = useCallback(
    (href: string, event?: { preventDefault: () => void }) => {
      if (!href.startsWith('#')) {
        return;
      }

      const targetId = href.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        event?.preventDefault();
        setActiveHref(href);
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', href);
      }
    },
    [prefersReducedMotion]
  );

  return (
    <>
      <main className="portfolio-levels">
        <section id="home" className="portfolio-level level-home" aria-label="Home">
          <HeroIdentity />
        </section>
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
      </main>
      <div id="dock-root">
        <PortfolioDock activeHref={activeHref} onNavigate={handleNavigate} />
      </div>
    </>
  );
}
