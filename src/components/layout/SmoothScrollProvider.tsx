"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollState } from "@/lib/scroll-store";
import { appStore } from "@/lib/app-store";
import { boutique } from "@/lib/boutique-store";

/**
 * The premium-scroll backbone.
 *
 * Lenis is driven by GSAP's ticker (single rAF loop for the whole app), and
 * ScrollTrigger is updated from Lenis' scroll event so pinning/scrub stay
 * perfectly in sync with the smoothed scroll position. The 3D scene reads
 * scrollState (updated here) instead of subscribing to React — no re-renders.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: 1.25,
      // Expo-out: long, weighty glide that decelerates slowly — feels expensive.
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: prefersReduced ? 1 : 0.1,
      anchors: { offset: 0, onComplete: () => {} },
    });

    lenis.on(
      "scroll",
      (e: { scroll: number; progress: number; velocity: number }) => {
        scrollState.scroll = e.scroll;
        scrollState.progress = e.progress;
        scrollState.velocity = e.velocity;
        ScrollTrigger.update();
      }
    );

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Hold scrolling at the top while the preloader plays, then release.
    if (!appStore.ready) {
      lenis.stop();
      window.scrollTo(0, 0);
    }
    const unsubscribe = appStore.subscribe(() => {
      if (appStore.ready) {
        lenis.start();
        ScrollTrigger.refresh();
      }
    });

    // Lock scrolling while the preview modal is open.
    const unsubscribeBoutique = boutique.subscribe(() => {
      if (boutique.snapshot.isOpen) lenis.stop();
      else if (appStore.ready) lenis.start();
    });

    // Recalculate triggers once fonts/layout settle.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      gsap.ticker.remove(raf);
      window.removeEventListener("load", refresh);
      unsubscribe();
      unsubscribeBoutique();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
