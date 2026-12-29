import { ArrowUpRight, Factory, Globe2, Handshake, Lightbulb, MapPin, ShieldCheck, Truck, Zap } from "lucide-react";
import { YouTubeFacade } from "@/components/sections/YouTubeFacade";
import { HISTORY } from "@/lib/history";
import { LINKS } from "@/components/sections/data";
import { CtaBand } from "../CtaBand";
import { CountUp } from "./CountUp";
import { HistoryLine, type Milestone } from "./HistoryLine";

/* -------------------------------------------------------------------------------------------------
 * Quem somos (v131): fundo branco, texto centralizado, já abre com o vídeo institucional.
 * Conta os 20 anos: números, linha do tempo com fotos, o que fazemos hoje, valores e o time.
 * ----------------------------------------------------------------------------------------------- */

const H2 = "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[40px] lg:text-[48px]";
const SUB = "mx-auto mt-4 max-w-[720px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]";

// fotos de cada marco (só fotos reais da Camasso ou dos próprios produtos)
const PHOTO: Record<string, { image: string; alt: string }> = {
  "2010": { image: "/img/produtos/etiqueta-bopp.jpg", alt: "Etiquetas produzidas pela Camasso" },
  "2014–2015": { image: "/img/valores/fabrica-selfie.webp", alt: "Equipe da fábrica da Camasso" },
  "2016–2017": { image: "/img/produtos/pulseira-premium.jpg", alt: "Pulseira hospitalar Camasso" },
  "2018": { image: "/img/solucoes/impressoras.jpg", alt: "Impressoras térmicas" },
  "2019": { image: "/img/valores/escritorio-azul.webp", alt: "Equipe do escritório da Camasso" },
  "2022": { image: "/img/valores/fachada-drone.webp", alt: "Sede da Camasso em Barueri (SP)" },
  "2025": { image: "/img/valores/feira-estande.webp", alt: "Estande da Camasso na Feira Hospitalar" },
};
const MILESTONES: Milestone[] = HISTORY.map((m) => ({ ...m, ...(PHOTO[m.year] ?? {}) }));

const NUMBERS = [
  { to: 20, suffix: " anos", small: "de mercado, desde 2006" },
  { to: 2500, prefix: "+", small: "clientes atendidos" },
  { to: 800, prefix: "+", small: "parceiros em todo o país" },
  { to: 10, prefix: "+", suffix: " mil", small: "produtos por mês" },
];

const TODAY = [
  { icon: Factory, title: "Fabricação própria", text: "Pulseiras, etiquetas e embalagens de unitarização produzidas na nossa fábrica, em Barueri (SP).", image: "/img/solucoes/pulseiras.jpg" },
  { icon: Truck, title: "Importação direta", text: "Impressoras térmicas, totens, PDVs e telas interativas com importação direta e preço competitivo.", image: "/img/solucoes/totens.jpg" },
  { icon: MapPin, title: "Outsourcing em São Paulo", text: "Equipamento, insumo e suporte técnico em um só contrato, no estado de São Paulo.", image: "/img/solucoes/impressoras.jpg" },
  { icon: Globe2, title: "Entrega em todo o Brasil", text: "Insumos e venda de equipamentos com entrega em qualquer estado, direto e pela rede de parceiros.", image: "/img/solucoes/etiquetas.jpg" },
];

const VALUES = [
  { icon: Zap, title: "Eficiência", text: "Otimizamos os processos do cliente para reduzir custo e ganhar tempo em cada etapa." },
  { icon: ShieldCheck, title: "Segurança", text: "Garantimos a integridade dos dados e a rastreabilidade da identificação do começo ao fim." },
  { icon: Lightbulb, title: "Inovação", text: "Evoluímos as soluções continuamente, acompanhando a tecnologia e a necessidade de cada operação." },
];

const TEAM = [
  { src: "/img/valores/feira-equipe.webp", alt: "Equipe Camasso em feira", cls: "row-span-2" },
  { src: "/img/valores/fabrica-selfie.webp", alt: "Equipe da fábrica da Camasso", cls: "" },
  { src: "/img/valores/equipe-rosa.webp", alt: "Equipe da fábrica da Camasso", cls: "row-span-2" },
  { src: "/img/valores/escritorio-azul.webp", alt: "Equipe do escritório da Camasso", cls: "" },
  { src: "/img/valores/fachada-drone.webp", alt: "Sede da Camasso em Barueri", cls: "" },
  { src: "/img/valores/feira-estande.webp", alt: "Estande da Camasso em feira", cls: "" },
];

export function AboutPage() {
  return (
    <>
      {/* 1. Abertura branca, centralizada, já com o vídeo */}
      <section className="pb-[clamp(48px,6vw,88px)] pt-[130px] text-center lg:pt-[160px]">
        <div className="cm-container">
          <p data-reveal className="text-[15px] font-semibold uppercase tracking-[0.18em] text-cm-green-dark">Quem somos · desde 2006</p>
          <h1 data-reveal style={{ ["--d" as string]: "80ms" }} className="mx-auto mt-4 max-w-[980px] text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-cm-dark sm:text-[54px] lg:text-[68px]">
            20 anos identificando o que <span className="text-cm-green-dark">não pode dar errado.</span>
          </h1>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className={SUB}>
            A Camasso nasceu em 2006 para resolver um problema que não admite erro: identificar com segurança pessoas, produtos e processos. Hoje fabrica pulseiras e etiquetas, importa equipamentos e cuida da operação inteira de quem atende.
          </p>
          <div data-reveal="card" style={{ ["--d" as string]: "220ms" }} className="relative mx-auto mt-10 aspect-video w-full max-w-[1040px] overflow-hidden rounded-[28px] bg-cm-dark shadow-[0_30px_80px_rgba(6,31,30,0.22)]">
            <YouTubeFacade id="trWEVGsLOgY" title="Vídeo institucional da Camasso" />
          </div>
        </div>
      </section>

      {/* 2. Números */}
      <section className="pb-[clamp(56px,7vw,104px)]">
        <div className="cm-container">
          <ul className="mx-auto grid max-w-[1100px] grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
            {NUMBERS.map((n, i) => (
              <li key={n.small} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className="cm-glass rounded-[24px] border border-black/5 px-4 py-7 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] lg:py-9">
                <p className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-cm-green-dark lg:text-[48px]">
                  <CountUp to={n.to} prefix={n.prefix} suffix={n.suffix} />
                </p>
                <p className="mt-3 text-[14.5px] leading-[20px] text-cm-text lg:text-[16px]">{n.small}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. História */}
      <section id="historia" className="scroll-mt-24 pb-[clamp(64px,8vw,120px)]">
        <div className="cm-container">
          <div className="text-center">
            <h2 data-reveal className={H2}>
              Uma história construída <span className="text-cm-green-dark">ano a ano.</span>
            </h2>
            <p data-reveal className={SUB}>
              Do primeiro escritório à nova planta fabril: cada etapa ampliou o que entregamos, com mais produtos, mais tecnologia e mais proximidade com a operação de quem atendemos.
            </p>
          </div>
          <div className="mt-14 lg:mt-20">
            <HistoryLine items={MILESTONES} />
          </div>
        </div>
      </section>

      {/* 4. O que fazemos hoje */}
      <section className="pb-[clamp(64px,8vw,120px)]">
        <div className="cm-container">
          <div className="text-center">
            <h2 data-reveal className={H2}>
              O que a Camasso <span className="text-cm-green-dark">faz hoje.</span>
            </h2>
            <p data-reveal className={SUB}>Fabricação, importação, operação e entrega: tudo o que a identificação precisa, com uma empresa só.</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
            {TODAY.map((t, i) => (
              <li key={t.title} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className="group overflow-hidden rounded-[24px] bg-white text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={t.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                </div>
                <div className="px-6 pb-7 pt-6">
                  <span className="cm-float mx-auto -mt-12 flex size-12 items-center justify-center rounded-[14px] bg-cm-green-dark text-white shadow-[0_10px_24px_rgba(0,133,66,0.3)]">
                    <t.icon size={22} />
                  </span>
                  <h3 className="mt-4 text-[19px] font-semibold text-cm-dark">{t.title}</h3>
                  <p className="mt-2 text-[15px] leading-[23px] text-cm-text">{t.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Valores */}
      <section className="pb-[clamp(64px,8vw,120px)]">
        <div className="cm-container">
          <div className="text-center">
            <h2 data-reveal className={H2}>
              Nossos <span className="text-cm-green-dark">valores.</span>
            </h2>
            <p data-reveal className={SUB}>Eficiência, segurança e inovação no dia a dia de um time que cuida de cada entrega, da produção ao pós-venda.</p>
          </div>
          <ul className="mx-auto mt-10 grid max-w-[1100px] gap-4 sm:grid-cols-3 lg:mt-14 lg:gap-5">
            {VALUES.map((v, i) => (
              <li key={v.title} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className="cm-glass flex flex-col items-center rounded-[28px] border border-black/5 px-8 py-12 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] lg:py-14">
                <span className="cm-float flex size-16 items-center justify-center rounded-[20px] bg-cm-green/10 text-cm-green-dark">
                  <v.icon size={28} />
                </span>
                <h3 className="mt-6 text-[24px] font-semibold text-cm-dark">{v.title}</h3>
                <p className="mt-3 text-[16px] leading-[25px] text-cm-text">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. O time */}
      <section className="pb-[clamp(64px,8vw,120px)]">
        <div className="cm-container">
          <div className="text-center">
            <h2 data-reveal className={H2}>
              Gente que cuida <span className="text-cm-green-dark">de cada entrega.</span>
            </h2>
            <p data-reveal className={SUB}>Da fábrica ao escritório e às feiras do setor, um time que conhece a operação de quem atendemos.</p>
          </div>
          <ul className="mx-auto mt-10 grid max-w-[1100px] grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] lg:mt-14 lg:grid-cols-4 lg:gap-4">
            {TEAM.map((t, i) => (
              <li key={t.src + i} data-reveal="card" style={{ ["--d" as string]: `${i * 70}ms` }} className={`group overflow-hidden rounded-[20px] ${t.cls}`}>
                <img src={t.src} alt={t.alt} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 flex flex-col items-center gap-3 text-center">
            <p className="text-[18px] font-medium text-cm-dark">Quer fazer parte do time?</p>
            <a href={LINKS.trabalheConosco} target="_blank" rel="noopener noreferrer" className="cm-btn cm-btn-primary inline-flex items-center gap-2">
              Trabalhe conosco <ArrowUpRight size={16} />
            </a>
            <span className="inline-flex items-center gap-1.5 text-[13.5px] text-cm-text">
              <Handshake size={14} /> Vagas no LinkedIn da Camasso
            </span>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
