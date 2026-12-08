import { useState } from 'react';
import { FloatingDock, type FloatingDockItem } from './FloatingDock';

const ICON_PROPS = {
  width: '100%',
  height: '100%',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

const DOCK_ITEMS: FloatingDockItem[] = [
  {
    title: 'Home',
    href: '#home',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5a1.5 1.5 0 0 1 3 0V21H18a1 1 0 0 0 1-1V9.5" />
      </svg>
    ),
  },
  {
    title: 'About',
    href: '#about',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
      </svg>
    ),
  },
  {
    title: 'Skills',
    href: '#skills',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="m8 9-3 3 3 3" />
        <path d="m16 9 3 3-3 3" />
        <path d="m13.5 7-3 10" />
      </svg>
    ),
  },
  {
    title: 'Project',
    href: '#project',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.6.8l1.2 1.6a2 2 0 0 0 1.6.8H19a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
        <path d="M9.5 14h5" />
      </svg>
    ),
  },
  {
    title: 'Education',
    href: '#education',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5" />
        <path d="M22 10v6" />
      </svg>
    ),
  },
  {
    title: 'Certifications',
    href: '#certifications',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="9" r="5" />
        <path d="m9 13.5-1.5 7 4.5-2.2 4.5 2.2-1.5-7" />
      </svg>
    ),
  },
  {
    title: 'GitHub',
    href: 'https://github.com/apoorvgarewal07',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M15 22v-3.8a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.4-3.7 1.4a12.8 12.8 0 0 0-6.7 0C5.8 1.4 4.7 1.8 4.7 1.8a4.8 4.8 0 0 0-.1 3.5 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22" />
        <path d="M9 18c-4.5 1.5-4.5-2-6.5-2.5" />
      </svg>
    ),
  },
];

export interface PortfolioDockProps {
  activeHref?: string;
  onNavigate?: (href: string, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Bottom-middle portfolio dock bar with active indicator state.
 */
export function PortfolioDock({ activeHref: controlledHref, onNavigate }: PortfolioDockProps) {
  const [internalHref, setInternalHref] = useState('#home');
  const activeHref = controlledHref ?? internalHref;

  return (
    <div className="floating-dock-shell">
      <FloatingDock
        items={DOCK_ITEMS}
        activeHref={activeHref}
        onItemSelect={(item, event) => {
          if (item.href.startsWith('#')) {
            setInternalHref(item.href);
          }
          onNavigate?.(item.href, event);
        }}
      />
    </div>
  );
}
