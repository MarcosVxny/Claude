import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Segments } from "@/components/sections/Segments";
import { FeaturedSlider } from "@/components/sections/FeaturedSlider";
import { ContactForm } from "@/components/sections/ContactForm";
import { About } from "@/components/sections/About";
import { FaqAndSeals } from "@/components/sections/FaqAndSeals";
import { Footer } from "@/components/sections/Footer";

// Mesma ordem do site Simpress: Header, Hero, Soluções, Segmentos, Produtos (slider),
// Formulário, bloco final (FAQ + selos) e Footer. "Quem somos" fica como bloco extra.
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Solutions />
        <Segments />
        <FeaturedSlider />
        <ContactForm />
        <About />
        <FaqAndSeals />
      </main>
      <Footer />
    </>
  );
}
