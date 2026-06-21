"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

import { boutique, useBoutique } from "@/lib/boutique-store";
import { getPerfume } from "@/data/perfumes";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useIsMobile } from "@/hooks/useMediaQuery";

const PreviewScene = dynamic(() => import("@/components/three/PreviewScene"), {
  ssr: false,
  loading: () => null,
});

const ease = [0.16, 1, 0.3, 1] as const;

const TIERS = [
  { key: "salida", label: "Salida", roman: "I" },
  { key: "corazon", label: "Corazón", roman: "II" },
  { key: "fondo", label: "Fondo", roman: "III" },
] as const;

/**
 * Expanded preview overlay. Focuses one fragrance in 3D with its full notes and
 * story, while the nav stays visible above it (z-40 < nav z-50) so the visitor
 * never loses the boutique context. Esc / backdrop / nav-navigation all close.
 */
export function PerfumePreview() {
  const { activeId, isOpen } = useBoutique();
  const perfume = getPerfume(activeId);
  const isMobile = useIsMobile();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") boutique.close();
    };
    const onHash = () => boutique.close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && perfume && (
        <motion.div
          key="preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease }}
          className="fixed inset-0 z-40 flex items-stretch justify-center"
          data-lenis-prevent
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Cerrar"
            onClick={() => boutique.close()}
            className="absolute inset-0 bg-ink/85 backdrop-blur-xl"
          />

          {/* Panel */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="relative m-auto grid max-h-[92svh] w-full max-w-6xl grid-cols-1 overflow-hidden border border-gold/15 bg-ink-soft/70 shadow-2xl backdrop-blur-2xl md:max-h-[86svh] md:grid-cols-2"
          >
            {/* Accent wash */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(80% 60% at 25% 30%, ${perfume.accent}1f, transparent 70%)`,
              }}
            />

            {/* Close */}
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => boutique.close()}
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center text-ivory-dim transition-colors hover:text-gold-light"
            >
              <span className="relative block h-4 w-4">
                <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
              </span>
            </button>

            {/* 3D focus */}
            <div className="relative h-[40svh] md:h-auto">
              <PreviewScene perfume={perfume} postfx={!isMobile} />
            </div>

            {/* Details */}
            <div className="relative flex flex-col overflow-y-auto px-8 py-10 md:px-12 md:py-14">
              <div className="flex items-center justify-between gap-4">
                <span
                  className="font-sans text-[0.6rem] uppercase tracking-luxe"
                  style={{ color: perfume.accent }}
                >
                  {perfume.brand}
                </span>
                <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/60">
                  {perfume.family}
                </span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2.5rem,5vw,4rem)] font-light leading-none text-ivory">
                {perfume.name}
              </h2>
              <p className="mt-6 max-w-md font-sans text-sm font-light leading-relaxed text-ivory-dim">
                {perfume.story}
              </p>

              {/* Notes pyramid */}
              <div className="mt-10 space-y-5">
                {TIERS.map((t) => (
                  <div
                    key={t.key}
                    className="flex items-baseline gap-5 border-t border-gold/12 pt-5"
                  >
                    <span className="w-6 shrink-0 font-display text-base text-gold/50">
                      {t.roman}
                    </span>
                    <div>
                      <p
                        className="mb-1.5 font-sans text-[0.55rem] uppercase tracking-luxe"
                        style={{ color: perfume.accent }}
                      >
                        {t.label}
                      </p>
                      <p className="font-display text-xl font-light text-ivory">
                        {perfume.notes[t.key].join(" · ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Acquire row */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-gold/12 pt-8">
                <div>
                  <p className="font-display text-3xl font-light text-gold-light">
                    {perfume.price}
                  </p>
                  <p className="mt-1 font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
                    {perfume.concentration} · 50 ml
                  </p>
                </div>
                <Magnetic strength={0.4}>
                  <Button>Añadir a la colección</Button>
                </Magnetic>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
