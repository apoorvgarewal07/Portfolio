import React, { useId, useRef, useState } from 'react';
import { motion, useAnimationFrame, useReducedMotion } from 'motion/react';

export interface SquigglyTextProps {
  /** The text or nodes to wrap with the squiggly effect. */
  children: React.ReactNode;
  /** Number of distinct displacement frames to cycle through. */
  steps?: number;
  /** Time between filter swaps, in milliseconds. */
  stepDuration?: number;
  /** Maximum displacement in pixels, or a two-value tuple alternated per step. */
  scale?: number | [number, number];
  /** Turbulence base frequency. */
  baseFrequency?: number;
  /** Number of turbulence octaves. */
  numOctaves?: number;
  /** Wrapper element type. */
  as?: 'span' | 'div';
  /** Optional class names for the wrapper. */
  className?: string;
  /** Optional inline styles for the wrapper (filter is reserved). */
  style?: React.CSSProperties;
}

/**
 * Renders text with a stepped hand-drawn wobble via SVG turbulence and displacement filters.
 */
export function SquigglyText({
  children,
  steps = 5,
  stepDuration = 80,
  scale = [6, 8],
  baseFrequency = 0.02,
  numOctaves = 3,
  as = 'span',
  className,
  style,
}: SquigglyTextProps) {
  const rawId = useId();
  const safeBaseId = `squiggly-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const prefersReducedMotion = useReducedMotion();

  const safeSteps = Math.max(1, Math.floor(steps));
  const safeDuration = Math.max(16, stepDuration);

  const [activeStep, setActiveStep] = useState(0);
  const stepRef = useRef(0);

  useAnimationFrame((time) => {
    if (prefersReducedMotion || safeSteps <= 1) return;
    const nextStep = Math.floor(time / safeDuration) % safeSteps;
    if (nextStep !== stepRef.current) {
      stepRef.current = nextStep;
      setActiveStep(nextStep);
    }
  });

  const MotionWrapper = as === 'div' ? motion.div : motion.span;

  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        style={{
          position: 'absolute',
          width: 0,
          height: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <defs>
          {Array.from({ length: safeSteps }, (_, index) => {
            const stepScale = Array.isArray(scale) ? scale[index % 2] : scale;
            return (
              <filter
                key={index}
                id={`${safeBaseId}-${index}`}
                x="-15%"
                y="-25%"
                width="130%"
                height="150%"
                colorInterpolationFilters="sRGB"
              >
                <feTurbulence
                  type="turbulence"
                  baseFrequency={baseFrequency}
                  numOctaves={numOctaves}
                  seed={index + 1}
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale={stepScale}
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            );
          })}
        </defs>
      </svg>

      <MotionWrapper
        className={className}
        style={{
          display: as === 'span' ? 'inline-block' : 'block',
          ...style,
          filter: prefersReducedMotion ? undefined : `url(#${safeBaseId}-${activeStep})`,
        }}
      >
        {children}
      </MotionWrapper>
    </>
  );
}
