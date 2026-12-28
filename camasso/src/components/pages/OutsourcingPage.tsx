import {
  ArrowRight, BadgeCheck, Boxes, Check, Cpu, Factory, LineChart, MapPin,
  ShieldCheck, Tag, TriangleAlert, Truck, Wrench, X, type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { SEGMENT_LIST } from "@/lib/catalog";
import { FaqList } from "./FaqList";
import { ExpandCards } from "./outsourcing/ExpandCards";
import { HeroSlides } from "./outsourcing/HeroSlides";
import { StepsTimeline } from "./outsourcing/StepsTimeline";
import { SustainCycle } from "./outsourcing/SustainCycle";

/* ---------------------------------------------------------------------------------------------
 * Página de Outsourcing (v118): a mais importante do site. Cada seção responde a uma dor do cliente.
 * Sem "tags" com ponto acima dos títulos (regra do site todo). Outsourcing é atendido SÓ no estado de São Paulo
 * (o suporte técnico é local); insumos e venda de equipamentos vão para todo o Brasil.
 * --------------------------------------------------------------------------------------------- */

const H2 = "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[38px] lg:text-[45px]";
const PAD = "py-[clamp(64px,8vw,120px)]";

function Head({ title, green, text, light = false }: { title: string; green?: string; text?: string; light?: boolean }) {
  return (
    <div className="cm-container text-center" data-reveal>
      <h2 className={`mx-auto max-w-[900px] ${H2} ${light ? "text-white" : "text-cm-dark"}`}>
        {title} {green && <span className={light ? "text-cm-green" : "text-cm-green-dark"}>{green}</span>}
      </h2>
      {text && <p className={`mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] ${light ? "text-white/80" : "text-cm-text"}`}>{text}</p>}
    </div>
  );
}

const TRUST = [
  { big: "Desde 2006", small: "20 anos em ambientes críticos" },
  { big: "ISO 9001 · 14001 · 45001", small: "operação certificada" },
  { big: "Estado de São Paulo", small: "suporte técnico local" },
  { big: "1 contrato", small: "equipamento, insumo e suporte" },
];

/** Tabela "sem outsourcing × com a Camasso". */
const PAINS: { before: string; after: string; text: string }[] = [
  { before: "O equipamento parou e a operação parou junto.", after: "Manutenção preventiva e corretiva", text: "Acompanhamos, consertamos e, se preciso, trocamos o equipamento." },
  { before: "Comprar equipamento pesa no caixa.", after: "Sem custo de aquisição", text: "Mensalidade previsível no lugar do investimento." },
  { before: "O insumo acabou na pior hora.", after: "Reposição programada", text: "Etiquetas, pulseiras e ribbons chegam antes de faltar." },
  { before: "Vários fornecedores e ninguém resolve.", after: "Um contrato, um responsável", text: "Equipamento, insumo, manutenção e suporte num só canal." },
  { before: "A tecnologia ficou velha.", after: "Parque sempre revisado", text: "Equipamentos atualizados e prontos para uso." },
  { before: "Ninguém sabe quanto custa a operação.", after: "Controle e previsibilidade", text: "Centro de custo e relatórios de consumo." },
];

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Boxes, title: "Equipamentos", text: "Impressoras, totens, PDVs, telas e notebooks sempre disponíveis e revisados." },
  { icon: Tag, title: "Insumos", text: "Etiquetas, pulseiras, ribbons e embalagens, com reposição programada." },
  { icon: Wrench, title: "Manutenção e suporte", text: "Preventiva e corretiva, com troca de peças e suporte técnico especializado." },
  { icon: LineChart, title: "Gestão e tecnologia", text: "Plataforma NDD em nuvem, controle por centro de custo e relatórios de consumo." },
];

const EQUIP = [
  { icon: "printer" as const, name: "Impressoras térmicas", short: "Impressoras", text: "Etiquetas, pulseiras e cupons, com os insumos no mesmo contrato.", image: "/img/banners/foto-impressoras-termicas.webp", href: "/equipamentos/impressoras-termicas/" },
  { icon: "totem" as const, name: "Totens de autoatendimento", short: "Totens", text: "Check-in, senhas, triagem e pedidos sem fila.", image: "/img/banners/foto-totens.webp", href: "/equipamentos/totens/" },
  { icon: "pdv" as const, name: "PDVs", text: "Pontos de venda completos e padronizados.", image: "/img/banners/foto-pdvs.webp", href: "/equipamentos/pdvs/" },
  { icon: "tela" as const, name: "Telas interativas", short: "Telas", text: "Reuniões, treinamentos, aulas e atendimento.", image: "/img/banners/foto-telas-interativas.webp", href: "/equipamentos/telas-interativas/" },
  { icon: "notebook" as const, name: "Notebooks", text: "Parque atualizado para a sua equipe, com suporte.", image: "/img/banners/foto-notebooks.webp", href: "/equipamentos/notebooks/" },
];

const INSUMOS = [
  { name: "Pulseiras", href: "/insumos/pulseiras/" },
  { name: "Etiquetas", href: "/insumos/etiquetas/" },
  { name: "Ribbons", href: "/insumos/ribbons/" },
  { name: "Unitarização", href: "/insumos/unitarizacao/" },
];

const NDD_BENEFITS = [
  "Centralização da operação em uma única plataforma",
  "Redução de custos com gestão inteligente de insumos",
  "Monitoramento remoto, sem intervenção local",
  "Compatível com múltiplos dispositivos e fabricantes",
  "Automação de processos operacionais",
  "Mais previsibilidade e controle financeiro",
];

const WHY: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: BadgeCheck, title: "Experiência e especialização", text: "Mais de 20 anos de atuação, com foco em ambientes críticos como hospitais, indústrias e operações logísticas." },
  { icon: MapPin, title: "Suporte técnico perto de você", text: "Outsourcing atendido no estado de São Paulo, com suporte técnico no local ou à distância." },
  { icon: Truck, title: "Importação direta e competitividade", text: "Controle da cadeia de fornecimento, com importação direta de equipamentos e insumos." },
  { icon: Factory, title: "Fabricação própria de insumos", text: "Pulseiras, etiquetas e embalagens produzidas em Barueri (SP), com controle de qualidade." },
  { icon: Cpu, title: "Gestão completa de outsourcing", text: "Modelo que une equipamento, tecnologia e operação, com controle total e menos falhas." },
  { icon: ShieldCheck, title: "Operação certificada", text: "ISO 9001 (qualidade), ISO 14001 (meio ambiente) e ISO 45001 (saúde e segurança do trabalho)." },
];

const OUT_FAQ = [
  { q: "O que está incluso no outsourcing da Camasso?", a: "O equipamento, a instalação, a manutenção preventiva e corretiva, a troca de peças e o suporte técnico. Os insumos (etiquetas, pulseiras e ribbons) podem entrar no mesmo contrato, com reposição programada." },
  { q: "Em quais regiões o outsourcing é atendido?", a: "O outsourcing é atendido no estado de São Paulo, onde está o nosso suporte técnico. Insumos e venda de equipamentos são entregues em todo o Brasil." },
  { q: "Preciso comprar os equipamentos?", a: "Não. No outsourcing você não tem custo de aquisição: usa o equipamento e paga uma mensalidade, transformando investimento em custo operacional." },
  { q: "E se o equipamento parar?", a: "A Camasso faz a manutenção, no local ou à distância, e troca o equipamento quando necessário, para a sua operação não parar." },
  { q: "Como é definido o valor?", a: "Cada proposta é montada sob medida, conforme os equipamentos, o volume e o tipo de operação." },
  { q: "Quais equipamentos posso contratar?", a: "Impressoras térmicas (etiqueta, pulseira, cupom e industriais), totens de autoatendimento, PDVs, telas interativas e notebooks." },
];

const CARD = "rounded-[24px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)]";

/** Cards vivos da plataforma NDD: cada ícone tem a sua animação em loop. */
function NddCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      <li data-reveal="card" className="relative overflow-hidden rounded-[24px] bg-cm-green-dark p-7 text-white sm:col-span-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[20px] font-semibold">Monitoramento contínuo</h3>
          <span className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-[13px] font-medium">
            <span className="cm-blink size-2 rounded-full bg-[#7df0a8]" /> ao vivo
          </span>
        </div>
        <svg viewBox="0 0 400 90" preserveAspectRatio="none" className="mt-5 h-[90px] w-full" aria-hidden>
          <path d="M0 45 H120 L135 20 L150 70 L165 10 L180 80 L195 45 H260 L270 32 L280 58 L290 45 H400" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          <path className="cm-pulse-line" d="M0 45 H120 L135 20 L150 70 L165 10 L180 80 L195 45 H260 L270 32 L280 58 L290 45 H400" fill="none" stroke="#7df0a8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={240} vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-3 text-[15px] leading-[23px] text-white/80">Todos os equipamentos acompanhados em tempo real, de qualquer fabricante e local.</p>
      </li>
      <li data-reveal="card" style={{ ["--d" as string]: "90ms" }} className={CARD}>
        <span className="relative flex size-14 items-center justify-center rounded-full bg-[#fdecea] text-[#c0392b]">
          <span aria-hidden className="cm-ring absolute inset-0 rounded-full border-2 border-[#c0392b]/50" />
          <span aria-hidden className="cm-ring cm-ring-2 absolute inset-0 rounded-full border-2 border-[#c0392b]/50" />
          <TriangleAlert size={24} />
        </span>
        <h3 className="mt-6 text-[19px] font-semibold text-cm-dark">Falhas identificadas antes</h3>
        <p className="mt-2 text-[15px] leading-[23px] text-cm-text">Alertas e prevenção para agir antes de parar.</p>
      </li>
      <li data-reveal="card" style={{ ["--d" as string]: "180ms" }} className={CARD}>
        <span className="flex h-14 items-end gap-1.5" aria-hidden>
          {[0, 0.3, 0.6, 0.15, 0.45].map((d, i) => (
            <span key={i} className="cm-bar h-full w-3 rounded-t-[4px] bg-cm-green" style={{ animationDelay: `${d}s` }} />
          ))}
        </span>
        <h3 className="mt-6 text-[19px] font-semibold text-cm-dark">Consumo e insumos</h3>
        <p className="mt-2 text-[15px] leading-[23px] text-cm-text">Controle do que é usado e reposição na hora certa.</p>
      </li>
      <li data-reveal="card" style={{ ["--d" as string]: "270ms" }} className={`flex items-center gap-6 sm:col-span-2 ${CARD}`}>
        <svg viewBox="0 0 60 60" className="size-16 shrink-0" aria-hidden>
          <circle cx="30" cy="30" r="26" fill="none" stroke="#e3ebe7" strokeWidth="5" />
          <circle cx="30" cy="30" r="26" fill="none" stroke="#0fb34b" strokeWidth="5" strokeLinecap="round" strokeDasharray="120 200" transform="rotate(-90 30 30)" />
          <g className="cm-hand">
            <line x1="30" y1="30" x2="30" y2="12" stroke="#012a27" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="30" cy="30" r="3.5" fill="#012a27" />
        </svg>
        <div>
          <h3 className="text-[19px] font-semibold text-cm-dark">Performance e uso</h3>
          <p className="mt-1 text-[15px] leading-[23px] text-cm-text">Relatórios de desempenho por equipamento e por centro de custo.</p>
        </div>
      </li>
    </ul>
  );
}

export function OutsourcingPage() {
  const segs = SEGMENT_LIST.filter((s) => !["orgaos-publicos", "controle-de-ativos-e-patrimonio"].includes(s.slug)).slice(0, 8);
  return (
    <>
      {/* 1. Hero: fundo troca entre as fotos dos equipamentos */}
      <section className="relative isolate overflow-hidden bg-[#012a27] text-white">
        <HeroSlides images={EQUIP.map((e) => e.image)} />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(1,42,39,.78)_0%,rgba(1,42,39,.6)_45%,rgba(1,42,39,.94)_100%)]" />
        <div className="cm-container flex min-h-[660px] flex-col items-center justify-center pb-20 pt-[150px] text-center lg:min-h-[740px]">
          <h1 className="mx-auto max-w-[960px] text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[54px] lg:text-[68px]">Equipamento, insumo e suporte num contrato só.</h1>
          <p className="mx-auto mt-6 max-w-[700px] text-pretty text-[17px] leading-[27px] text-white/85 lg:text-[20px] lg:leading-[31px]">
            Você usa o equipamento e paga pelo uso. A Camasso cuida da tecnologia, dos insumos, da manutenção e do suporte. O problema deixa de ser seu.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#contato" className="cm-btn !bg-cm-green !text-cm-footer">
              Falar com um especialista <ArrowRight size={18} />
            </a>
            <a href="#como-funciona" className="cm-btn border border-white/40 !bg-white/5 !text-white backdrop-blur-sm hover:!bg-white/15">
              Como funciona
            </a>
          </div>
        </div>
        <ul className="cm-container relative grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
          {TRUST.map((t) => (
            <li key={t.big} className="px-2 py-6 text-center lg:py-8">
              <strong className="block text-[18px] font-semibold leading-tight lg:text-[22px]">{t.big}</strong>
              <span className="mt-1 block text-[13px] text-white/70 lg:text-[14px]">{t.small}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Tabela de dores: sem outsourcing × com a Camasso */}
      <section className={PAD}>
        <Head title="O problema era seu." green="Agora é nosso." text="Cada dor da sua operação vira responsabilidade da Camasso." />
        <div className="cm-container mt-12">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_10px_50px_rgba(6,31,30,0.08)]">
            <div className="grid grid-cols-2 text-[14px] font-semibold md:grid-cols-[1fr_64px_1.15fr] md:text-[15px]">
              <div className="bg-[#e4e9e7] px-5 py-4 text-cm-dark/60 md:px-8 md:py-5">Sem outsourcing</div>
              <div className="hidden bg-[#e4e9e7] md:block" />
              <div className="bg-cm-green-dark px-5 py-4 text-white md:px-8 md:py-5">Com a Camasso</div>
            </div>
            {PAINS.map((p, i) => (
              <div key={p.after} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="group grid grid-cols-2 border-t border-black/[0.06] md:grid-cols-[1fr_64px_1.15fr]">
                <div className="flex items-start gap-3 bg-[#f0f3f2] px-4 py-5 text-[14.5px] leading-[21px] text-cm-dark/55 md:items-center md:gap-3.5 md:px-8 md:py-6 md:text-[16px] md:leading-[23px]">
                  <span className="mt-px flex size-6 shrink-0 items-center justify-center rounded-full bg-black/[0.07] text-cm-dark/45 md:mt-0 md:size-7">
                    <X size={14} strokeWidth={2.5} />
                  </span>
                  {p.before}
                </div>
                <div className="hidden items-center justify-center bg-gradient-to-r from-[#f0f3f2] to-white md:flex">
                  <ArrowRight size={20} className="text-cm-green-dark transition-transform duration-300 group-hover:translate-x-1" />
                </div>
                <div className="flex items-start gap-3 px-4 py-5 transition-colors duration-300 group-hover:bg-cm-green/[0.05] md:items-center md:gap-3.5 md:px-8 md:py-6">
                  <span className="mt-px flex size-6 shrink-0 items-center justify-center rounded-full bg-cm-green text-white md:mt-0 md:size-7">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>
                    <strong className="block text-[15px] font-semibold leading-[21px] text-cm-dark md:text-[17px] md:leading-[23px]">{p.after}</strong>
                    <span className="mt-0.5 hidden text-[15px] leading-[22px] text-cm-text sm:block">{p.text}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 + 4. Faixa escura com o grid da home: pilares e equipamentos */}
      <section className={`cm-grid-w relative isolate overflow-hidden bg-[#012a27] ${PAD}`}>
        <Head light title="Um modelo integrado em" green="quatro pilares" text="Equipamentos, insumos, manutenção e gestão numa só solução: controle total da operação, menos custo e mais eficiência." />
        <ul className="cm-container mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PILLARS.map((p, i) => (
            <li key={p.title} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className="group rounded-[24px] border border-white/10 bg-white/[0.06] p-7 text-white transition-[background-color,border-color] duration-500 hover:border-cm-green/50 hover:bg-white/[0.1]">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-[14px] bg-cm-green text-cm-footer transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <p.icon size={24} />
                </span>
                <span className="text-[14px] font-semibold text-white/40">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-[21px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[24px] text-white/75">{p.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(72px,9vw,130px)]">
          <Head light title="Equipamentos que você pode" green="usar com a Camasso" text="Tudo em outsourcing, com manutenção inclusa. Os insumos entram no mesmo contrato." />
          <div className="cm-container mt-12">
            <ExpandCards items={EQUIP} />
            <div data-reveal className="mt-5 flex flex-col gap-4 rounded-[24px] border border-white/10 bg-white/[0.06] px-7 py-6 text-white md:flex-row md:items-center md:justify-between">
              <p className="text-[17px] leading-[25px]">
                <strong className="font-semibold">Insumos no mesmo contrato:</strong> <span className="text-white/80">reposição antes de faltar.</span>
              </p>
              <ul className="flex flex-wrap gap-2">
                {INSUMOS.map((x) => (
                  <li key={x.name}>
                    <a href={x.href} className="block rounded-full bg-white/10 px-4 py-2 text-[14.5px] font-medium transition-colors hover:bg-cm-green hover:text-cm-footer">
                      {x.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Setores */}
      <section className={PAD}>
        <Head title="Outsourcing para cada" green="tipo de operação" text="Do hospital ao chão de fábrica, adaptamos o modelo à realidade do seu setor." />
        <ul className="cm-container mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {segs.map((s, i) => (
            <li key={s.slug} data-reveal="card" style={{ ["--d" as string]: `${(i % 4) * 80}ms` }}>
              <a href={`/${s.slug}/`} className="group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-cm-dark">
                <img src={s.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_35%]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 lg:p-5">
                  <span className="text-[15px] font-semibold leading-[20px] text-white lg:text-[17px]">{s.title.split(",")[0]}</span>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-all group-hover:bg-cm-green group-hover:text-cm-footer">
                    <ArrowRight size={16} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Plataforma NDD */}
      <section className={PAD}>
        <div className="cm-container grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div data-reveal>
            <h2 className={`${H2} text-cm-dark`}>
              Uma plataforma <span className="text-cm-green-dark">100% em nuvem</span> no controle
            </h2>
            <p className="mt-4 text-pretty text-[17px] leading-[27px] text-cm-text">
              A solução conta com a tecnologia NDD, que centraliza e monitora todos os dispositivos em tempo real, independentemente do fabricante ou da localização.
            </p>
            <ul className="mt-8 grid gap-3">
              {NDD_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[16px] leading-[24px] text-cm-dark">
                  <span className="mt-[2px] flex size-[22px] shrink-0 items-center justify-center rounded-full bg-cm-green/15 text-cm-green-dark">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <NddCards />
        </div>
      </section>

      {/* 7. Por que a Camasso */}
      <section className={PAD}>
        <Head title="Por que fazer outsourcing" green="com a Camasso" />
        <ul className="cm-container mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {WHY.map((w, i) => (
            <li
              key={w.title}
              data-reveal="card"
              style={{ ["--d" as string]: `${(i % 3) * 100}ms` }}
              className="group relative overflow-hidden rounded-[24px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[background-color,box-shadow] duration-500 hover:bg-cm-green-dark hover:shadow-[0_20px_50px_rgba(0,133,66,0.25)]"
            >
              <span aria-hidden className="absolute -right-3 -top-7 text-[120px] font-bold leading-none text-cm-green/[0.08] transition-colors duration-500 group-hover:text-white/10">{i + 1}</span>
              <span className="cm-float relative flex size-12 items-center justify-center rounded-full bg-cm-green-dark text-white transition-colors duration-500 group-hover:bg-white group-hover:text-cm-green-dark" style={{ animationDelay: `${i * 0.4}s` }}>
                <w.icon size={22} />
              </span>
              <h3 className="relative mt-5 text-[19px] font-semibold text-cm-dark transition-colors duration-500 group-hover:text-white">{w.title}</h3>
              <p className="relative mt-2 text-[15.5px] leading-[24px] text-cm-text transition-colors duration-500 group-hover:text-white/85">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Sustentabilidade: ciclo em loop */}
      <section className={PAD}>
        <Head title="Eficiência que também" green="reduz desperdício" text="O outsourcing usa melhor cada recurso: menos troca de equipamento, menos insumo desperdiçado e mais controle sobre o impacto." />
        <SustainCycle />
      </section>

      {/* 9. Passo a passo */}
      <section id="como-funciona" className={`scroll-mt-24 ${PAD}`}>
        <Head title="Do primeiro contato à" green="operação assistida" text="Cinco etapas para você ter tudo funcionando, e a Camasso cuidando do resto." />
        <StepsTimeline />
      </section>

      {/* 10. FAQ */}
      <section className={PAD}>
        <Head title="Perguntas sobre" green="outsourcing" />
        <div className="cm-container mt-10" data-reveal>
          <FaqList items={OUT_FAQ} className="mx-auto max-w-[900px]" />
        </div>
      </section>

      {/* 11. Formulário */}
      <ContactForm heading="Vamos desenhar o seu outsourcing?" intro="Conte como é a sua operação e um especialista monta uma proposta sob medida. Outsourcing atendido no estado de São Paulo." origem="pagina-outsourcing" defaultTipo="outsourcing" />
    </>
  );
}
