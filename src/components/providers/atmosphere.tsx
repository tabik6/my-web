"use client";

import { useEffect, useId, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { atmosphereStore } from "@/lib/atmosphere-store";

export function useAtmosphere() {
  const state = useSyncExternalStore(
    atmosphereStore.subscribe,
    atmosphereStore.getSnapshot,
    atmosphereStore.getServerSnapshot,
  );
  return { ...state, light: true, intensity: 1.8 };
}

const scrollLocks = new Set<string>();

/**
 * Pauses scrolling while something (preloader, menu, lightbox) owns the
 * screen. Locks are counted, so independent owners never release each other.
 */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();
  const id = useId();

  useEffect(() => {
    if (!lenis || !locked) return;
    scrollLocks.add(id);
    lenis.stop();
    return () => {
      scrollLocks.delete(id);
      if (scrollLocks.size === 0) lenis.start();
    };
  }, [lenis, locked, id]);
}

function IntroScrollLock() {
  const { introDone } = useAtmosphere();
  useScrollLock(!introDone);
  return null;
}

export function AtmosphereProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          autoRaf: true,
          lerp: 0.075,
          smoothWheel: true,
          anchors: { offset: -72 },
          stopInertiaOnNavigate: true,
        }}
      >
        <IntroScrollLock />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
