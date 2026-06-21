"use client";

import { motion } from "framer-motion";

import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const PHRASE = [
  "Oro Nocturno",
  "Demo-Perfume",
  "Alta Perfumería",
  "Edición Limitada",
  "Grasse",
];

/**
 * Slow editorial ribbon. Two identical tracks scroll seamlessly; the oversized
 * outlined serif reads as a couture runway caption rather than a banner.
 */
export function Marquee() {
  const reduced = usePrefersReducedMotion();
  const track = [...PHRASE, ...PHRASE];

  return (
    <div
      className="relative z-10 flex select-none overflow-hidden border-y border-gold/10 py-10"
      aria-hidden
    >
      <motion.div
        className="flex shrink-0 items-center gap-16 pr-16"
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        {[...track, ...track].map((word, i) => (
          <span key={i} className="flex items-center gap-16">
            <span
              className="font-display text-[clamp(2.5rem,7vw,6rem)] font-light italic text-transparent"
              style={{ WebkitTextStroke: "1px rgba(199,162,92,0.5)" }}
            >
              {word}
            </span>
            <span className="text-2xl text-gold/50">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
