"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";

import { appStore } from "@/lib/app-store";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Cinematic opening. A precise counter climbs 0→100 while the wordmark settles,
 * then a champagne wipe lifts the curtain to unveil the scene. Releases the
 * scroll lock (via appStore) only once the curtain has cleared.
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [display, setDisplay] = useState(0);
  const count = useMotionValue(0);
  const progress = useMotionValue(0);
  const scaleX = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    const controls = animate(count, 100, {
      duration: 2.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        setDisplay(Math.round(v));
        progress.set(v);
      },
      onComplete: () => {
        const t = setTimeout(() => setVisible(false), 450);
        return () => clearTimeout(t);
      },
    });
    return () => controls.stop();
  }, [count, progress]);

  return (
    <AnimatePresence onExitComplete={() => appStore.setReady(true)}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-ink px-6 py-10 md:px-14 md:py-14"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 1.1, ease }}
        >
          {/* faint gold field */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(80% 60% at 50% 30%, rgba(199,162,92,0.12), transparent 70%)",
            }}
          />

          {/* top row */}
          <motion.div
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center justify-between"
          >
            <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
              Alta Perfumería
            </span>
            <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
              Grasse · MCMXX
            </span>
          </motion.div>

          {/* center wordmark */}
          <motion.div
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-col items-center text-center"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, ease, delay: 0.1 }}
                className="block font-display text-[clamp(2.5rem,9vw,7rem)] font-light tracking-[0.18em] text-ivory"
              >
                Demo-Perfume
              </motion.span>
            </span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-4 font-display text-lg italic text-gold-light/80"
            >
              Oro Nocturno
            </motion.span>
          </motion.div>

          {/* bottom: progress + counter */}
          <motion.div
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-end justify-between"
          >
            <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
              Componiendo la experiencia
            </span>
            <span className="font-display text-5xl font-light tabular-nums text-ivory md:text-7xl">
              {String(display).padStart(2, "0")}
            </span>
          </motion.div>

          {/* progress hairline */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold-deep via-gold-light to-gold"
            style={{ scaleX }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
