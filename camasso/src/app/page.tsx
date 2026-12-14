import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Categories } from "@/components/sections/Categories";
import { Segments } from "@/components/sections/Segments";
import { FeaturedSlider } from "@/components/sections/FeaturedSlider";
import { About } from "@/components/sections/About";
import { CertsAndFaq } from "@/components/sections/CertsAndFaq";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Categories />
        <Segments />
        <FeaturedSlider />
        <About />
        <CertsAndFaq />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
