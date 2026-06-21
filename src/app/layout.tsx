import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Cursor } from "@/components/layout/Cursor";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SharedCanvas } from "@/components/three/SharedCanvas";
import { PerfumePreview } from "@/components/sections/PerfumePreview";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Demo-Perfume — Oro Nocturno · Eau de Parfum",
  description:
    "Oro Nocturno, de Demo-Perfume. Un elixir de ámbar nacido de la medianoche. Una experiencia olfativa cinematográfica.",
  metadataBase: new URL("https://demo-perfume.example"),
  openGraph: {
    title: "Demo-Perfume — Oro Nocturno",
    description: "Un elixir de ámbar nacido de la medianoche.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jost.variable} antialiased`}
    >
      <body className="grain bg-ink text-ivory">
        <Preloader />
        <SharedCanvas />
        <Cursor />
        <ScrollProgress />
        <SmoothScrollProvider>
          <Navbar />
          {children}
        </SmoothScrollProvider>
        <PerfumePreview />
      </body>
    </html>
  );
}
