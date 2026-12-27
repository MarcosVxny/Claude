import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Segments } from "@/components/sections/Segments";
import { OutsourcingCards } from "@/components/sections/Outsourcing";
import { VamosAteVoce } from "@/components/sections/VamosAteVoce";
import { About, AboutValues } from "@/components/sections/About";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Timeline } from "@/components/sections/Timeline";
import { Blog } from "@/components/sections/Blog";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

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
          <VamosAteVoce />
          <OutsourcingCards />
          <HowItWorks />
        </div>
        <div className="cm-band">
          <About />
          <Timeline />
          <AboutValues />
        </div>
        <Blog />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
