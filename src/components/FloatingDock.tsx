import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

export interface FloatingDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface FloatingDockProps {
  items: FloatingDockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
  activeHref?: string;
  onItemSelect?: (item: FloatingDockItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface FloatingDockDesktopProps {
  items: FloatingDockItem[];
  className?: string;
  activeHref?: string;
  onItemSelect?: (item: FloatingDockItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface FloatingDockMobileProps {
  items: FloatingDockItem[];
  className?: string;
  activeHref?: string;
  onItemSelect?: (item: FloatingDockItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface IconContainerProps {
  mouseX: MotionValue<number>;
  title: string;
  icon: React.ReactNode;
  href: string;
  isActive?: boolean;
  onSelect?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

function joinClasses(...classes: Array<string | undefined | false>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * macOS-style floating navigation dock with responsive desktop magnification and mobile drawer.
 */
export function FloatingDock({
  items,
  desktopClassName,
  mobileClassName,
  activeHref,
  onItemSelect,
}: FloatingDockProps) {
  return (
    <>
      <FloatingDockDesktop
        items={items}
        className={desktopClassName}
        activeHref={activeHref}
        onItemSelect={onItemSelect}
      />
      <FloatingDockMobile
        items={items}
        className={mobileClassName}
        activeHref={activeHref}
        onItemSelect={onItemSelect}
      />
    </>
  );
}

/**
 * Expandable mobile dock menu positioned cleanly in the bottom-middle zone.
 */
export function FloatingDockMobile({
  items,
  className,
  activeHref,
  onItemSelect,
}: FloatingDockMobileProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Mobile Navigation Dock"
      data-dock-interactive="true"
      className={joinClasses('floating-dock-mobile', className)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="floating-dock-mobile-list"
            className="floating-dock-mobile-list"
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {items.map((item, idx) => {
              const isActive = activeHref === item.href;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: 8,
                    transition: { delay: idx * 0.03 },
                  }}
                  transition={{ delay: (items.length - 1 - idx) * 0.035 }}
                >
                  <a
                    href={item.href}
                    aria-label={item.title}
                    aria-current={isActive ? 'page' : undefined}
                    className={joinClasses(
                      'floating-dock-mobile-item',
                      isActive && 'is-active'
                    )}
                    onClick={(e) => {
                      onItemSelect?.(item, e);
                      setOpen(false);
                    }}
                  >
                    <span className="floating-dock-mobile-icon">{item.icon}</span>
                    <span className="floating-dock-mobile-label">{item.title}</span>
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? 'Close navigation dock' : 'Open navigation dock'}
        onClick={() => setOpen((prev) => !prev)}
        className="floating-dock-mobile-trigger"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {open ? (
            <>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </>
          ) : (
            <>
              <path d="M4 8h16" />
              <path d="M4 16h16" />
            </>
          )}
        </svg>
      </button>
    </nav>
  );
}

/**
 * Desktop floating glass dock tracking cursor X across icons for spring magnification.
 */
export function FloatingDockDesktop({
  items,
  className,
  activeHref,
  onItemSelect,
}: FloatingDockDesktopProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label="Primary Navigation Dock"
      data-dock-interactive="true"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={joinClasses('floating-dock-desktop', className)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {items.map((item) => (
        <IconContainer
          mouseX={mouseX}
          key={item.title}
          title={item.title}
          icon={item.icon}
          href={item.href}
          isActive={activeHref === item.href}
          onSelect={(e) => onItemSelect?.(item, e)}
        />
      ))}
    </motion.nav>
  );
}

/**
 * Individual dock icon item that scales smoothly with cursor proximity.
 */
export function IconContainer({
  mouseX,
  title,
  icon,
  href,
  isActive = false,
  onSelect,
}: IconContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [42, 76, 42]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [42, 76, 42]);
  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [20, 36, 20]);
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [20, 36, 20]);

  const springConfig = { mass: 0.1, stiffness: 150, damping: 12 };
  const width = useSpring(widthTransform, springConfig);
  const height = useSpring(heightTransform, springConfig);
  const widthIcon = useSpring(widthTransformIcon, springConfig);
  const heightIcon = useSpring(heightTransformIcon, springConfig);

  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      aria-label={title}
      aria-current={isActive ? 'page' : undefined}
      className="floating-dock-link"
      onClick={onSelect}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <motion.div
        ref={ref}
        style={
          prefersReducedMotion
            ? { width: 42, height: 42 }
            : { width, height }
        }
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={joinClasses(
          'floating-dock-item',
          isActive && 'is-active'
        )}
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              role="tooltip"
              initial={{ opacity: 0, y: 8, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: 4, x: '-50%' }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="floating-dock-tooltip"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          style={
            prefersReducedMotion
              ? { width: 20, height: 20 }
              : { width: widthIcon, height: heightIcon }
          }
          className="floating-dock-icon-wrap"
        >
          {icon}
        </motion.div>
        {isActive && <span className="floating-dock-active-dot" aria-hidden="true" />}
      </motion.div>
    </a>
  );
}
