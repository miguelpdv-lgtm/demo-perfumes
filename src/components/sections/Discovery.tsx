"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { PERFUMES } from "@/data/perfumes";
import { boutique } from "@/lib/boutique-store";
import { AmbientField } from "@/components/three/AmbientField";
import { PerfumeView } from "@/components/three/PerfumeView";
import { RevealText } from "@/components/ui/RevealText";

const ease = [0.16, 1, 0.3, 1] as const;

const TIER_LABELS: Record<string, string> = {
  salida: "Salida",
  corazon: "Corazón",
  fondo: "Fondo",
};

export function Discovery() {
  const [active, setActive] = useState(0);
  const perfume = PERFUMES[active];

  return (
    <section
      id="descubrir"
      className="relative z-10 flex min-h-svh items-center overflow-hidden px-6 py-28 md:px-16 md:py-32"
    >
      {/* Mood clouds tinted by the focused fragrance */}
      <AmbientField className="absolute inset-0" color={perfume.accent} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Index list */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-5 font-sans text-[0.6rem] uppercase tracking-wide-luxe text-amethyst-soft/80 md:text-[0.65rem]"
          >
            Exploración Olfativa
          </motion.p>
          <RevealText
            as="h2"
            text="Recorre la colección"
            className="mb-10 font-display text-[clamp(2.25rem,6vw,4.5rem)] font-light leading-[0.95] text-ivory"
          />

          <ul className="flex flex-col">
            {PERFUMES.map((p, i) => (
              <li key={p.id} className="border-t border-white/[0.08] last:border-b">
                <button
                  type="button"
                  data-hover
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => boutique.open(p.id)}
                  className="group flex w-full items-center justify-between py-5 text-left transition-colors"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className="font-sans text-[0.6rem] tabular-nums tracking-luxe transition-colors"
                      style={{ color: i === active ? p.accent : undefined }}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display text-2xl font-light transition-all duration-500 md:text-4xl ${
                        i === active
                          ? "translate-x-2 text-ivory"
                          : "text-ivory-dim/50"
                      }`}
                    >
                      {p.name}
                    </span>
                  </span>
                  <span
                    className={`font-sans text-[0.6rem] uppercase tracking-luxe transition-opacity duration-500 ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ color: p.accent }}
                  >
                    {p.family}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured bottle + animated notes */}
        <div className="relative flex flex-col items-center">
          <div className="relative h-[44vh] w-full md:h-[58vh]">
            <PerfumeView
              perfume={perfume}
              hovered
              className="absolute inset-0"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={perfume.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease }}
              className="mt-6 grid w-full max-w-md grid-cols-3 gap-4 text-center"
            >
              {(["salida", "corazon", "fondo"] as const).map((tier, ti) => (
                <div key={tier}>
                  <p
                    className="mb-3 font-sans text-[0.55rem] uppercase tracking-luxe"
                    style={{ color: perfume.accent }}
                  >
                    {TIER_LABELS[tier]}
                  </p>
                  <ul className="space-y-1.5">
                    {perfume.notes[tier].map((n, ni) => (
                      <motion.li
                        key={n}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.1 + ti * 0.08 + ni * 0.05,
                          ease,
                        }}
                        className="font-display text-base font-light text-ivory"
                      >
                        {n}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
