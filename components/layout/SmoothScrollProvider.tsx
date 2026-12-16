'use client';

import { useSyncExternalStore } from 'react';
import { ReactLenis } from 'lenis/react';
import { MotionConfig } from 'motion/react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const motionWrapped = (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: [0.23, 1, 0.32, 1], duration: 0.36 }}
    >
      {children}
    </MotionConfig>
  );

  if (isReducedMotion) {
    return motionWrapped;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.15,
        smoothWheel: true,
        anchors: { offset: -64 },
      }}
    >
      {motionWrapped}
    </ReactLenis>
  );
}
