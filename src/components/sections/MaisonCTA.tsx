"use client";

import { motion } from "framer-motion";

import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";

const ease = [0.16, 1, 0.3, 1] as const;

export function MaisonCTA() {
  return (
    <section
      id="contacto"
      className="vignette relative z-10 flex min-h-svh flex-col items-center justify-center px-6 py-28 text-center md:py-32"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mb-8 font-sans text-[0.6rem] uppercase tracking-wide-luxe text-amethyst-soft/80 md:text-[0.65rem]"
      >
        El Círculo Demo-Perfume
      </motion.p>

      <RevealText
        as="h2"
        text="Encuentra tu memoria"
        className="font-display text-[clamp(2.75rem,10vw,8rem)] font-light leading-[0.9] text-ivory"
      />

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.25, ease }}
        className="mt-8 max-w-md font-sans text-sm font-light leading-relaxed text-ivory-dim"
      >
        Recibe en privado nuestras ediciones limitadas, invitaciones a la maison
        de Grasse y la presentación de cada nueva fragancia antes que nadie.
      </motion.p>

      <motion.form
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay: 0.4, ease }}
        onSubmit={(e) => e.preventDefault()}
        className="group mt-12 flex w-full max-w-md items-center gap-4 border-b border-gold/30 pb-4 transition-colors focus-within:border-gold"
      >
        <input
          type="email"
          required
          placeholder="Su correo electrónico"
          className="flex-1 bg-transparent font-sans text-sm font-light text-ivory placeholder:text-ivory-dim/50 focus:outline-none"
        />
        <button
          type="submit"
          className="font-sans text-xs uppercase tracking-luxe text-gold-light transition-colors hover:text-ivory"
        >
          Suscribirse →
        </button>
      </motion.form>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-12"
      >
        <Magnetic strength={0.4}>
          <a
            href="#catalogo"
            className="font-sans text-[0.65rem] uppercase tracking-luxe text-ivory-dim transition-colors hover:text-gold-light"
          >
            Volver al catálogo
          </a>
        </Magnetic>
      </motion.div>
    </section>
  );
}
