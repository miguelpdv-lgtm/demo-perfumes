export function Footer() {
  return (
    <footer className="relative z-10 border-t border-gold/10 bg-ink px-6 pb-12 pt-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <p className="font-display text-3xl font-light tracking-[0.22em] text-ivory">
            Demo-Perfume
          </p>

          <div>
            <h3 className="mb-6 font-sans text-[0.6rem] uppercase tracking-luxe text-gold-light/70">
              Síguenos
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-block font-sans text-sm font-light text-ivory-dim transition-colors hover:text-gold-light"
                >
                  Instagram
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold/60 transition-all duration-500 ease-[var(--ease-lux)] group-hover:w-full" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-gold/10 pt-8 text-center md:flex-row md:text-left">
          <p className="font-sans text-[0.65rem] uppercase tracking-luxe text-ivory-dim/60">
            © {new Date().getFullYear()} Demo-Perfume · Todos los derechos
            reservados
          </p>
          <p className="font-sans text-[0.65rem] uppercase tracking-luxe text-ivory-dim/60">
            Grasse, Francia
          </p>
        </div>
      </div>
    </footer>
  );
}
