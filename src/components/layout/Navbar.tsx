"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { useReady } from "@/lib/app-store";
import { Magnetic } from "@/components/ui/Magnetic";

const LINKS = [
  { label: "Catálogo", href: "#catalogo" },
  { label: "Descubrir", href: "#descubrir" },
  { label: "Contacto", href: "#contacto" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Navbar() {
  const ready = useReady();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 1.2, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <AnimatePresence>
          {scrolled && !menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 -z-10 border-b border-gold/10 bg-ink/55 backdrop-blur-xl"
            />
          )}
        </AnimatePresence>

        <nav className="mx-auto flex max-w-[1700px] items-center justify-between px-6 py-6 md:px-12">
          <a
            href="#top"
            className="font-display text-xl font-medium tracking-[0.28em] text-ivory transition-colors hover:text-gold-light md:text-2xl"
            onClick={() => setMenuOpen(false)}
          >
            Demo-Perfume
          </a>

          <ul className="hidden items-center gap-10 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative font-sans text-xs uppercase tracking-luxe text-ivory-dim transition-colors hover:text-ivory"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 ease-[var(--ease-lux)] group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <Magnetic className="hidden md:block">
            <a
              href="#catalogo"
              className="font-sans text-xs uppercase tracking-luxe text-gold-light transition-colors hover:text-ivory"
            >
              Catálogo
            </a>
          </Magnetic>

          {/* Mobile trigger */}
          <button
            aria-label="Abrir menú"
            onClick={() => setMenuOpen((o) => !o)}
            className="relative z-50 flex h-8 w-8 flex-col items-end justify-center gap-[6px] md:hidden"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 4, width: 28 } : { rotate: 0, y: 0, width: 28 }}
              className="block h-px bg-ivory"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -4, width: 28 } : { rotate: 0, y: 0, width: 18 }}
              className="block h-px bg-ivory"
            />
          </button>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink-soft px-6 pb-12 pt-28 md:hidden"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  "radial-gradient(80% 50% at 50% 20%, rgba(199,162,92,0.14), transparent 70%)",
              }}
            />
            <ul className="relative flex flex-col gap-2">
              {LINKS.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.7, ease }}
                    className="block font-display text-5xl font-light text-ivory"
                  >
                    <span className="mr-3 align-super font-sans text-xs text-gold/60">
                      0{i + 1}
                    </span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="relative flex items-center justify-between border-t border-gold/15 pt-6"
            >
              <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
                Grasse · MCMXX
              </span>
              <span className="font-display text-lg italic text-gold-light">
                Oro Nocturno
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
