"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const TEXT =
  "Perseguimos la hora entre el ocaso y la penumbra — cuando el oro se disuelve en sombra — y la detuvimos. Una sola gota es una medianoche recordada.";

export function Manifesto() {
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = section.current;
    const para = wrap.current;
    if (!el || !para) return;
    const words = para.querySelectorAll<HTMLElement>("[data-w]");

    const ctx = gsap.context(() => {
      gsap.to(words, {
        color: "#f4eee3",
        stagger: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=160%",
          scrub: 0.8,
          pin: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      id="elixir"
      className="relative z-10 flex min-h-svh flex-col items-center justify-center gap-10 px-6"
    >
      <span className="font-sans text-[0.6rem] uppercase tracking-wide-luxe text-gold-light/70">
        Manifiesto
      </span>
      <p
        ref={wrap}
        className="max-w-4xl text-center font-display text-[clamp(1.9rem,5vw,4rem)] font-light leading-[1.25]"
      >
        {TEXT.split(" ").map((w, i) => (
          <span
            key={`${w}-${i}`}
            data-w
            className="inline-block"
            style={{ color: "rgba(207,198,182,0.18)" }}
          >
            {w}
            {" "}
          </span>
        ))}
      </p>
    </section>
  );
}
