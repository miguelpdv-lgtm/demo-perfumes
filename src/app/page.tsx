import { Hero } from "@/components/sections/Hero";
import { Catalog } from "@/components/sections/Catalog";
import { Manifesto } from "@/components/sections/Manifesto";
import { Discovery } from "@/components/sections/Discovery";
import { Marquee } from "@/components/sections/Marquee";
import { MaisonCTA } from "@/components/sections/MaisonCTA";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="relative w-full">
      <Hero />
      <Catalog />
      <Manifesto />
      <Discovery />
      <Marquee />
      <MaisonCTA />
      <Footer />
    </main>
  );
}
