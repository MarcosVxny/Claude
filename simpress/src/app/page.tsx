import { Header } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/Header";
import { Hero } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/Hero";
import { SolutionCards } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/SolutionCards";
import { Segments } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/Segments";
import { ProductSlider } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/ProductSlider";
import { ContactForm } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/ContactForm";
import { BlogAndSeals } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/BlogAndSeals";
import { Footer } from "@/components/sites/simpress-com-br-baeae81c/root-8a5edab2/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <SolutionCards />
        <Segments />
        <ProductSlider />
        <ContactForm />
        <BlogAndSeals />
      </main>
      <Footer />
    </>
  );
}
