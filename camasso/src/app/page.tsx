import type { Metadata } from "next";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Segments } from "@/components/sections/Segments";
import { OutsourcingCards } from "@/components/sections/Outsourcing";
import { OutsourcingAnimation } from "@/components/sections/OutsourcingAnimation";
import { About, AboutIntro, AboutValues } from "@/components/sections/About";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Timeline } from "@/components/sections/Timeline";
import { Blog } from "@/components/sections/Blog";
import { ContactForm } from "@/components/sections/ContactForm";
import { ExpandPanel } from "@/components/sections/ExpandPanel";
import { Footer } from "@/components/sections/Footer";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Estrutura da home: Hero → Cards de soluções → Segmentos → Outsourcing → Como funciona → Empresa → Linha do tempo → Blog → Formulário → Rodapé.
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Solutions />
        <Segments />
        <div className="cm-zone-light">
          <OutsourcingAnimation />
          <OutsourcingCards />
          <HowItWorks />
          <ExpandPanel intro={<AboutIntro />}>
            <About />
          </ExpandPanel>
        </div>
        <div className="cm-band">
          <div className="cm-grid-region">
            <Timeline />
          </div>
          <AboutValues />
        </div>
        <Blog />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
