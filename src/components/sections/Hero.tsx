"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import { useReady } from "@/lib/app-store";
import { Magnetic } from "@/components/ui/Magnetic";
import { AmbientField } from "@/components/three/AmbientField";
import { HeroBottle } from "@/components/three/HeroBottle";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const yBottle = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="vignette relative flex min-h-svh flex-col items-center justify-between overflow-hidden px-6 pb-12 pt-28 text-center md:pb-16 md:pt-32"
    >
      {/* Atmosphere + the single hero flacon */}
      <AmbientField className="absolute inset-0" color="#6d49b5" />
      <motion.div style={{ y: yBottle }} className="absolute inset-0">
        <HeroBottle className="absolute inset-0" />
      </motion.div>

      {/* Top: brand */}
      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 1.2, ease }}
          className="mb-5 font-sans text-[0.6rem] uppercase tracking-wide-luxe text-amethyst-soft/80 md:text-[0.65rem]"
        >
          Maison de Alta Perfumería · Grasse · 1920
        </motion.p>

        <h1 className="font-display text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[0.9] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "120%" }}
              animate={ready ? { y: "0%" } : {}}
              transition={{ delay: 0.35, duration: 1.3, ease }}
              className="block text-ivory"
            >
              Demo-Perfume
            </motion.span>
          </span>
        </h1>
      </motion.div>

      {/* Bottom: statement + CTA */}
      <motion.div
        style={{ y: yText, opacity: fade }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.85, duration: 1.2, ease }}
          className="font-display text-[clamp(1.4rem,4vw,2.4rem)] font-light italic text-gold-light"
        >
          El arte de la memoria olfativa
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.05, duration: 1.2, ease }}
          className="mt-6 max-w-md font-sans text-sm font-light leading-relaxed text-ivory-dim"
        >
          Una selección de las casas de perfumería más codiciadas del mundo,
          reunida en una sola dirección.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.25, duration: 1.2, ease }}
          className="mt-9 flex flex-col items-center gap-8"
        >
          <Magnetic strength={0.45}>
            <a
              href="#catalogo"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-gold/50 px-9 py-4 font-sans text-xs uppercase tracking-luxe text-gold-light transition-colors duration-500 hover:text-ink"
            >
              <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100" />
              Explorar el catálogo
            </a>
          </Magnetic>

          <span className="relative block h-10 w-px overflow-hidden bg-gold/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-gold-light"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
