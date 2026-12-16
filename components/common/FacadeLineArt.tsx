'use client';

import { motion, useReducedMotion } from 'motion/react';

interface FacadeLineArtProps {
  className?: string;
}

const STROKE_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];
const VIEWPORT_TRIGGER = { once: true, amount: 0.25 } as const;

/**
 * Minimalist architectural line-art motif depicting Al Posto Giusto at
 * Marina Parque das Nações: signature sail-slice emblem, yacht masts,
 * Grana Padano wheel silhouette, and gentle Tagus marina swells.
 */
export function FacadeLineArt({ className = '' }: FacadeLineArtProps) {
  const shouldReduceMotion = useReducedMotion();

  const drawTransition = (delay: number) => ({
    duration: shouldReduceMotion ? 0 : 0.72,
    delay: shouldReduceMotion ? 0 : delay,
    ease: STROKE_EASE,
  });

  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Distant Marina yacht masts & stays */}
      <motion.path
        d="M52 138V44L92 138M124 138V34L160 138"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 0.85 }}
        viewport={VIEWPORT_TRIGGER}
        transition={drawTransition(0)}
      />

      {/* Signature Al Posto Giusto leaning sail-slice & hull */}
      <motion.path
        d="M214 34 C 242 56, 266 88, 272 126 C 238 130, 200 128, 172 120 C 184 86, 198 58, 214 34 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={VIEWPORT_TRIGGER}
        transition={drawTransition(0.14)}
      />
      <motion.path
        d="M154 132 C 194 146, 248 146, 290 128"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={VIEWPORT_TRIGGER}
        transition={drawTransition(0.24)}
      />

      {/* Cheese-slice apertures & subtle wheel silhouette */}
      <circle cx="215" cy="84" r="7" stroke="currentColor" strokeWidth="1.05" />
      <circle cx="238" cy="106" r="5" stroke="currentColor" strokeWidth="1.05" />
      <circle cx="198" cy="108" r="3.5" stroke="currentColor" strokeWidth="1.05" />

      {/* Marina promenade horizon */}
      <line x1="22" y1="148" x2="338" y2="148" stroke="currentColor" strokeWidth="1.15" />

      {/* Tagus marina wave strokes */}
      <motion.path
        d="M36 163C74 156 108 170 146 163C184 156 218 170 256 163C284 158 306 166 328 163"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.25 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={VIEWPORT_TRIGGER}
        transition={drawTransition(0.36)}
      />
      <motion.path
        d="M68 176C102 170 134 182 172 176C210 170 242 182 284 176"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeLinecap="round"
        initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.2 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={VIEWPORT_TRIGGER}
        transition={drawTransition(0.46)}
      />
    </svg>
  );
}
