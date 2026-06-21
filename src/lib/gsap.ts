"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Single source of truth for GSAP plugin registration.
 * Import { gsap, ScrollTrigger } from here everywhere so plugins are only
 * registered once, on the client.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // Luxury default easing + timing for the whole site.
  gsap.defaults({ ease: "power3.out", duration: 1.1 });
}

export { gsap, ScrollTrigger };
