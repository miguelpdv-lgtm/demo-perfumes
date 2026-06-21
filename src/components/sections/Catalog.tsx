"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { PERFUMES, type Perfume } from "@/data/perfumes";
import { boutique } from "@/lib/boutique-store";
import { RevealText } from "@/components/ui/RevealText";

function CatalogCard({
  perfume,
  index,
  onOpen,
}: {
  perfume: Perfume;
  index: number;
  onOpen: (id: string) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      data-hover
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(perfume.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(perfume.id);
      }}
      className="group flex flex-col text-left outline-none"
    >
      {/* Typographic card — no image, no 3D in the carousel */}
      <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden border border-white/[0.06] transition-colors duration-700 group-hover:border-gold/40">
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(75% 65% at 50% 45%, ${perfume.accent}22, transparent 72%)`,
            opacity: hovered ? 1 : 0.55,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 130px -30px ${perfume.accent}` }}
        />

        <div className="relative flex flex-col items-center gap-5 transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.04]">
          <span
            className="font-display text-[clamp(4.5rem,9vw,7.5rem)] font-light leading-none"
            style={{ color: perfume.accent }}
          >
            0{index + 1}
          </span>
          <span className="h-px w-10 bg-gold/40" />
          <span className="font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/70">
            {perfume.concentration}
          </span>
        </div>

        <span className="absolute left-5 top-5 font-sans text-[0.6rem] uppercase tracking-luxe text-ivory-dim/50">
          0{index + 1} / 0{PERFUMES.length}
        </span>
        <span className="absolute bottom-5 right-5 translate-y-2 font-sans text-[0.6rem] uppercase tracking-luxe text-gold-light opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Ver ficha →
        </span>
      </div>

      {/* Identity */}
      <div className="mt-6">
        <span
          className="font-sans text-[0.6rem] uppercase tracking-luxe"
          style={{ color: perfume.accent }}
        >
          {perfume.brand}
        </span>
        <h3 className="mt-2 font-display text-3xl font-light text-ivory transition-colors duration-500 group-hover:text-gold-light">
          {perfume.name}
        </h3>
        <div className="mt-2 flex items-center gap-3 font-sans text-[0.65rem] uppercase tracking-luxe text-ivory-dim/70">
          <span>{perfume.family}</span>
          <span className="h-3 w-px bg-gold/30" />
          <span>{perfume.price}</span>
        </div>
      </div>
    </div>
  );
}

export function Catalog() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });

  // Coverflow scaling: items grow toward the centre of the viewport and shrink
  // / fade toward the edges — the "comes and goes" feel of the portrait wall,
  // adapted to a horizontal carousel. Driven by rAF, no React re-renders.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;

    const update = () => {
      const rect = track.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const reach = rect.width / 1.4;
      for (const card of cardRefs.current) {
        if (!card) continue;
        const cr = card.getBoundingClientRect();
        const cc = cr.left + cr.width / 2;
        const norm = Math.min(Math.abs(cc - center) / reach, 1);
        const scale = (1 - norm * 0.16).toFixed(3);
        card.style.transform = `scale(${scale})`;
        card.style.opacity = (1 - norm * 0.5).toFixed(3);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollByCards = (dir: number) => {
    const track = trackRef.current;
    if (!track) return;
    const first = cardRefs.current[0];
    const step = first
      ? first.getBoundingClientRect().width + 32
      : track.clientWidth * 0.5;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Drag to scroll (desktop); touch swipe works natively.
  const onPointerDown = (e: React.PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    drag.current = {
      down: true,
      startX: e.clientX,
      startLeft: track.scrollLeft,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.down || !trackRef.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.startLeft - dx;
  };
  const onPointerUp = () => {
    drag.current.down = false;
  };

  const handleOpen = (id: string) => {
    if (drag.current.moved) return; // ignore click that ended a drag
    boutique.open(id);
  };

  return (
    <section id="catalogo" className="relative z-10 overflow-hidden py-24 md:py-32">
      <div className="mx-auto mb-12 flex max-w-[1500px] flex-col gap-6 px-6 md:mb-16 md:flex-row md:items-end md:justify-between md:px-12">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="mb-5 font-sans text-[0.6rem] uppercase tracking-wide-luxe text-amethyst-soft/80 md:text-[0.65rem]"
          >
            Catálogo · Perfumería de autor
          </motion.p>
          <RevealText
            as="h2"
            text="Catálogo"
            className="font-display text-[clamp(3rem,9vw,7rem)] font-light leading-none text-ivory"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mt-6 max-w-md font-sans text-sm font-light leading-relaxed text-ivory-dim"
          >
            Las firmas más codiciadas del mundo, reunidas en una sola tienda.
            Arrastra para recorrer la selección y abre cada frasco para conocer
            su historia.
          </motion.p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => scrollByCards(-1)}
            className="flex h-12 w-12 items-center justify-center border border-gold/25 text-ivory-dim transition-colors duration-500 hover:border-gold/60 hover:text-gold-light"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            onClick={() => scrollByCards(1)}
            className="flex h-12 w-12 items-center justify-center border border-gold/25 text-ivory-dim transition-colors duration-500 hover:border-gold/60 hover:text-gold-light"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
          </button>
        </div>
      </div>

      {/* Carousel track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex snap-x snap-mandatory gap-8 overflow-x-auto px-[8vw] pb-6 [-ms-overflow-style:none] [scrollbar-width:none] lg:px-[22vw] [&::-webkit-scrollbar]:hidden"
      >
        {PERFUMES.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="w-[80vw] shrink-0 snap-center will-change-transform sm:w-[52vw] lg:w-[30vw]"
          >
            <CatalogCard perfume={p} index={i} onOpen={handleOpen} />
          </div>
        ))}
      </div>
    </section>
  );
}
