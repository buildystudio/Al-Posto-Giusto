'use client';

import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];
const VIEWPORT_CONFIG = { once: true, amount: 0.1 } as const;

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

/**
 * Scroll-triggered block reveal obeying WCAG reduced-motion and mobile viewport stability.
 * Never wraps above-the-fold Hero LCP content and avoids layout/paint properties.
 */
export function MotionReveal({
  children,
  className = '',
  delay = 0,
  distance = 16,
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0.01 }
          : { opacity: 0.01, transform: `translate3d(0, ${distance}px, 0)` }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      }
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: shouldReduceMotion ? 0.18 : 0.48,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerGroupProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerGroup({
  children,
  className = '',
}: MotionStaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.06,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function MotionStaggerItem({
  children,
  className = '',
}: MotionStaggerItemProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: shouldReduceMotion
          ? { opacity: 0.01 }
          : { opacity: 0.01, transform: 'translate3d(0, 14px, 0)' },
        visible: {
          opacity: 1,
          transform: 'translate3d(0, 0, 0)',
          transition: {
            duration: shouldReduceMotion ? 0.16 : 0.44,
            ease: EASE_OUT_EXPO,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionClipRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Curtain clip-path reveal for editorial photographic plates.
 * GPU-composited and collapses cleanly to an opacity fade under reduced motion.
 */
export function MotionClipReveal({
  children,
  className = '',
  delay = 0,
}: MotionClipRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 0.01 }
          : {
              opacity: 0.01,
              clipPath: 'inset(0% 0% 10% 0%)',
              transform: 'translate3d(0, 12px, 0)',
            }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              transform: 'translate3d(0, 0, 0)',
            }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: shouldReduceMotion ? 0.18 : 0.62,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskTextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Editorial masked typography entrance rising out of an overflow-clipped baseline.
 */
export function MaskTextReveal({
  children,
  className = '',
  delay = 0,
}: MaskTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0.01 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0.01, transform: 'translate3d(0, 108%, 0)' },
          visible: {
            opacity: 1,
            transform: 'translate3d(0, 0%, 0)',
            transition: {
              duration: 0.72,
              delay,
              ease: EASE_OUT_EXPO,
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

interface ScrollHairlineProps {
  className?: string;
  tone?: 'dark' | 'light';
}

/**
 * 1px architectural hairline rule drawn from left to right when entering view.
 */
export function ScrollHairline({
  className = '',
  tone = 'dark',
}: ScrollHairlineProps) {
  const shouldReduceMotion = useReducedMotion();
  const lineTone = tone === 'light' ? 'bg-sand/15' : 'bg-charcoal/15';

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? { opacity: 0.01 } : { transform: 'scaleX(0)' }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { transform: 'scaleX(1)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: shouldReduceMotion ? 0.18 : 0.85,
        ease: EASE_OUT_EXPO,
      }}
      style={{ transformOrigin: '0% 50%' }}
      className={`h-px w-full ${lineTone} ${className}`}
    />
  );
}

interface MagneticWrapperProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Fine-pointer magnetic nudge for primary editorial CTAs.
 * Translates on GPU via useMotionTemplate and resets cleanly on pointer leave.
 */
export function MagneticWrapper({
  children,
  className = '',
  strength = 0.22,
}: MagneticWrapperProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });
  const transform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0)`;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-9, Math.min(9, offsetX)));
    rawY.set(Math.max(-7, Math.min(7, offsetY)));
  };

  const resetPosition = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      style={{ transform }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
