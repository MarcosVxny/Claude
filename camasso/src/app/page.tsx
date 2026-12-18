import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Solutions } from "@/components/sections/Solutions";
import { Segments } from "@/components/sections/Segments";
import { Outsourcing } from "@/components/sections/Outsourcing";
import { About } from "@/components/sections/About";
import { Blog } from "@/components/sections/Blog";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

// Estrutura da home: Hero → Cards de soluções → Segmentos → Outsourcing → Empresa → Blog → Formulário → Rodapé.
export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Solutions />
        <Segments />
        <Outsourcing />
        <About />
        <Blog />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
