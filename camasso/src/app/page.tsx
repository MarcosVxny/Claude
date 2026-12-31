import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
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
import { COMPANY, SOCIAL } from "@/components/sections/data";

export const metadata: Metadata = pageMeta("/");

// Dados da empresa para o Google (o site antigo já tinha; sem certificações).
const BASE = "https://www.camasso.com.br";
const ORG = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${BASE}/#organization`,
      name: COMPANY.name,
      legalName: COMPANY.legalName,
      url: `${BASE}/`,
      logo: `${BASE}/img/brand/logo-camasso.png`,
      image: `${BASE}/img/brand/logo-camasso.png`,
      foundingDate: String(COMPANY.since),
      telephone: COMPANY.phoneHref,
      email: COMPANY.email,
      address: { "@type": "PostalAddress", streetAddress: COMPANY.addressLines[0], addressLocality: "Barueri", addressRegion: "SP", addressCountry: "BR" },
      sameAs: SOCIAL.map((x) => x.href),
    },
    { "@type": "WebSite", "@id": `${BASE}/#website`, name: COMPANY.name, url: `${BASE}/`, inLanguage: "pt-BR", publisher: { "@id": `${BASE}/#organization` } },
  ],
};

// Estrutura da home: Hero → Cards de soluções → Segmentos → Outsourcing → Como funciona → Empresa → Linha do tempo → Blog → Formulário → Rodapé.
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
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
