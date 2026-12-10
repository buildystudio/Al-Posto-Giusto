'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export const ESSENCE_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const ESSENCE_EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const ESSENCE_EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

export const ESSENCE_SPRING_TABS = {
  type: 'spring' as const,
  duration: 0.34,
  bounce: 0,
};

export function ScrollReadingProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#7D1E28] pointer-events-none"
    />
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  distance = 18,
}: EditorialRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: ESSENCE_EASE_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageCurtainProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ImageCurtain({
  children,
  className,
  delay = 0,
}: ImageCurtainProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{
        clipPath: 'inset(6% 0% 0% 0%)',
        opacity: 0.85,
        scale: 1.035,
      }}
      whileInView={{
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.68,
        delay,
        ease: ESSENCE_EASE_IN_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({
  children,
  className,
  offset = 24,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y, scale: 1.08 }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface AnimatedStatNumberProps {
  value: string;
}

export function AnimatedStatNumber({ value }: AnimatedStatNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const numericTarget = Number.parseInt(value, 10);
  const isPureInteger = !Number.isNaN(numericTarget) && String(numericTarget) === value.trim();
  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (!inView || !isPureInteger || shouldReduceMotion) return;
    const controls = animate(0, numericTarget, {
      duration: 0.8,
      ease: ESSENCE_EASE_OUT,
      onUpdate: (latest) => {
        setDisplayValue(String(Math.round(latest)));
      },
      onComplete: () => {
        setDisplayValue(value);
      },
    });
    return () => controls.stop();
  }, [inView, isPureInteger, numericTarget, shouldReduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}
