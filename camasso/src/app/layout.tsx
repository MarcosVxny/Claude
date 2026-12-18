import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { ScrollReveal } from "@/components/sections/ScrollReveal";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";

export const metadata: Metadata = {
  title: "Camasso | Soluções em Identificação, Etiquetas e Impressão Térmica",
  description:
    "Pulseiras de identificação hospitalar, etiquetas térmicas, impressoras em comodato, ribbons, PDVs, totens e telas interativas. Fabricação própria e entrega para todo o Brasil.",
  icons: { icon: "/img/brand/icone-camasso.png", apple: "/img/brand/icone-camasso.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('reveal-ready')" }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollReveal />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
