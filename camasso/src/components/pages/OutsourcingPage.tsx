import {
  Activity, ArrowRight, BadgeCheck, BarChart3, Boxes, Check, Clock, Cpu, Factory, Gauge, Globe2, Handshake, Headset, Laptop, Leaf, LineChart,
  MessagesSquare, MonitorSmartphone, PackageCheck, Presentation, Printer, Recycle, RefreshCw, ScanBarcode, ScrollText, ShieldCheck, Tag, Trash2,
  TriangleAlert, Truck, Wallet, Wrench, type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { FAQ, wa } from "@/components/sections/data";
import { SEGMENT_LIST } from "@/lib/catalog";

/* ---------------------------------------------------------------------------------------------
 * Página de Outsourcing (v117): a mais importante do site. Cada seção responde a uma dor do cliente:
 * hero → "o problema agora é nosso" (antes × com a Camasso) → o que está incluso → equipamentos e insumos
 * → setores → plataforma NDD → por que a Camasso → sustentabilidade → passo a passo → modelos de contratação
 * → FAQ → formulário. Textos de NDD, diferenciais e modelos vêm do site oficial da Camasso (/servicos-camasso).
 * --------------------------------------------------------------------------------------------- */

const H2 = "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]";
const LEAD = "mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text";

function Pill({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] ${light ? "border border-white/25 bg-white/10 text-white/90" : "bg-cm-green/10 text-cm-green-dark"}`}>
      <span className="size-1.5 rounded-full bg-cm-green" />
      {children}
    </span>
  );
}

function Head({ tag, title, green, text, light = false }: { tag: string; title: string; green?: string; text?: string; light?: boolean }) {
  return (
    <div className="cm-container text-center" data-reveal>
      <Pill light={light}>{tag}</Pill>
      <h2 className={`mx-auto mt-4 max-w-[900px] ${H2} ${light ? "!text-white" : ""}`}>
        {title} {green && <span className={light ? "text-cm-green" : "text-cm-green-dark"}>{green}</span>}
      </h2>
      {text && <p className={`${LEAD} ${light ? "!text-white/80" : ""}`}>{text}</p>}
    </div>
  );
}

const TRUST = [
  { big: "Desde 2006", small: "20 anos em ambientes críticos" },
  { big: "ISO 9001 · 14001 · 45001", small: "operação certificada" },
  { big: "Todo o Brasil", small: "entrega e suporte nacional" },
  { big: "1 contrato", small: "equipamento, insumo e suporte" },
];

/** Antes × com a Camasso: as dores que o outsourcing tira da mão do cliente. */
const PAINS: { icon: LucideIcon; before: string; after: string; text: string }[] = [
  { icon: TriangleAlert, before: "Equipamento parou, a operação parou.", after: "Manutenção preventiva e corretiva.", text: "A Camasso acompanha, conserta e, se preciso, troca o equipamento para a sua rotina não parar." },
  { icon: Wallet, before: "Comprar equipamento pesa no caixa.", after: "Sem custo de aquisição.", text: "Você troca o investimento por uma mensalidade previsível e usa o caixa no que é o seu negócio." },
  { icon: PackageCheck, before: "O insumo acabou na pior hora.", after: "Reposição de insumos programada.", text: "Etiquetas, pulseiras e ribbons de fabricação própria chegam antes de faltar." },
  { icon: Handshake, before: "Vários fornecedores, ninguém resolve.", after: "Um contrato, um responsável.", text: "Equipamento, insumo, manutenção e suporte com a mesma empresa e um só canal de atendimento." },
  { icon: RefreshCw, before: "A tecnologia ficou velha.", after: "Parque sempre revisado.", text: "Equipamentos atualizados e revisados, prontos para uso, sem você se preocupar com obsolescência." },
  { icon: BarChart3, before: "Ninguém sabe quanto custa a operação.", after: "Controle e previsibilidade.", text: "Gestão por centro de custo e relatórios de consumo para decidir com números." },
];

const PILLARS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Boxes, title: "Equipamentos", text: "Impressoras, totens, PDVs, telas e notebooks sempre disponíveis e revisados." },
  { icon: Tag, title: "Insumos", text: "Etiquetas, pulseiras, ribbons e embalagens de fabricação própria, com reposição." },
  { icon: Wrench, title: "Manutenção e suporte", text: "Preventiva e corretiva, com SLA, troca de peças e suporte técnico especializado." },
  { icon: LineChart, title: "Gestão e tecnologia", text: "Plataforma NDD em nuvem, controle por centro de custo e relatórios de consumo." },
];

const EQUIP = [
  { icon: Printer, name: "Impressoras térmicas", text: "Etiquetas, pulseiras e cupons, com insumos inclusos.", image: "/img/banners/foto-impressoras-termicas.webp", href: "/equipamentos/impressoras-termicas/" },
  { icon: MonitorSmartphone, name: "Totens de autoatendimento", text: "Check-in, senhas, triagem e pedidos sem fila.", image: "/img/banners/foto-totens.webp", href: "/equipamentos/totens/" },
  { icon: ScanBarcode, name: "PDVs", text: "Pontos de venda completos e padronizados.", image: "/img/banners/foto-pdvs.webp", href: "/equipamentos/pdvs/" },
  { icon: Presentation, name: "Telas interativas", text: "Reuniões, treinamentos, aulas e atendimento.", image: "/img/banners/foto-telas-interativas.webp", href: "/equipamentos/telas-interativas/" },
  { icon: Laptop, name: "Notebooks", text: "Parque atualizado para a sua equipe, com suporte.", image: "/img/banners/foto-notebooks.webp", href: "/equipamentos/notebooks/" },
];

const INSUMOS = [
  { name: "Pulseiras", href: "/insumos/pulseiras/" },
  { name: "Etiquetas", href: "/insumos/etiquetas/" },
  { name: "Ribbons", href: "/insumos/ribbons/" },
  { name: "Unitarização", href: "/insumos/unitarizacao/" },
];

const NDD: { icon: LucideIcon; title: string }[] = [
  { icon: Activity, title: "Monitoramento contínuo dos equipamentos" },
  { icon: TriangleAlert, title: "Identificação de falhas e prevenção" },
  { icon: Gauge, title: "Controle de consumo e insumos" },
  { icon: Clock, title: "Análise de performance e uso" },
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
  { icon: Globe2, title: "Operação nacional e estrutura robusta", text: "Atendimento em todo o território nacional, com rede logística e mais de 800 revendas parceiras." },
  { icon: Truck, title: "Importação direta e competitividade", text: "Controle da cadeia de fornecimento, com importação direta de equipamentos e insumos." },
  { icon: Factory, title: "Fabricação própria de insumos", text: "Pulseiras, etiquetas e embalagens produzidas em Barueri (SP), com controle de qualidade." },
  { icon: Cpu, title: "Gestão completa de outsourcing", text: "Modelo que une equipamento, tecnologia e operação, com controle total e menos falhas." },
  { icon: ShieldCheck, title: "Operação certificada", text: "ISO 9001 (qualidade), ISO 14001 (meio ambiente) e ISO 45001 (saúde e segurança do trabalho)." },
];

const SUST: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Leaf, title: "Menos desperdício de insumos", text: "A gestão inteligente repõe só o necessário e evita sobra e descarte." },
  { icon: RefreshCw, title: "Vida útil estendida", text: "Manutenção preventiva e reaproveitamento prolongam a vida dos equipamentos." },
  { icon: BarChart3, title: "Relatórios de impacto", text: "Consumo e impacto medidos por centro de custo." },
  { icon: Recycle, title: "Descarte responsável", text: "Logística reversa e destinação correta de insumos, peças e equipamentos." },
];

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessagesSquare, title: "Diagnóstico", text: "Entendemos a sua operação, os pontos de uso e o volume de que você precisa." },
  { icon: ScrollText, title: "Proposta sob medida", text: "Definimos equipamentos, insumos e o modelo de contratação ideal." },
  { icon: Truck, title: "Instalação", text: "Entregamos, instalamos e configuramos tudo, com início imediato da operação." },
  { icon: Activity, title: "Monitoramento", text: "Dispositivos conectados à plataforma NDD, com acompanhamento em tempo real." },
  { icon: Headset, title: "Reposição e suporte", text: "Insumos repostos e suporte técnico especializado, com troca quando preciso." },
];

const MODELS = [
  { title: "Mensalidade fixa", text: "Valor mensal definido para o escopo contratado, com total previsibilidade.", tag: "Previsível" },
  { title: "Franquia + excedente", text: "Volume mensal contratado, com cobrança apenas do que exceder.", tag: "Por volume" },
  { title: "Modelo combinado", text: "Combinação de mensalidade, franquias e demais componentes, desenhada para a sua operação.", tag: "Sob medida" },
];

const OUT_FAQ = [
  { q: "O que está incluso no outsourcing da Camasso?", a: "O equipamento, a instalação, a manutenção preventiva e corretiva, a troca de peças e o suporte técnico. Os insumos (etiquetas, pulseiras e ribbons) podem entrar no mesmo contrato, com reposição programada." },
  { q: "Preciso comprar os equipamentos?", a: "Não. No outsourcing você não tem custo de aquisição: usa o equipamento e paga uma mensalidade, transformando investimento em custo operacional." },
  { q: "E se o equipamento parar?", a: "A Camasso faz a manutenção, no local ou à distância, e troca o equipamento quando necessário, para a sua operação não parar." },
  { q: "Como é definido o valor?", a: "Cada proposta é montada caso a caso: mensalidade fixa, franquia com excedente ou um modelo combinado, conforme o volume e o tipo de operação." },
  ...FAQ.filter((f) => f.q.startsWith("A Camasso atende")),
  { q: "Quais equipamentos posso contratar?", a: "Impressoras térmicas (etiqueta, pulseira, cupom e industriais), totens de autoatendimento, PDVs, telas interativas e notebooks." },
];

export function OutsourcingPage() {
  const segs = SEGMENT_LIST.filter((s) => !["orgaos-publicos", "controle-de-ativos-e-patrimonio"].includes(s.slug)).slice(0, 8);
  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-[#012a27] text-white">
        <img src="/img/hero-atendimento.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(1,42,39,.72)_0%,rgba(1,42,39,.6)_45%,rgba(1,42,39,.92)_100%)]" />
        <div className="cm-container flex min-h-[640px] flex-col items-center justify-center pb-16 pt-[150px] text-center lg:min-h-[720px]">
          <Pill light>Outsourcing Camasso</Pill>
          <h1 className="mx-auto mt-5 max-w-[960px] text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[54px] lg:text-[68px]">Equipamento, insumo e suporte num contrato só.</h1>
          <p className="mx-auto mt-6 max-w-[680px] text-pretty text-[17px] leading-[27px] text-white/85 lg:text-[20px] lg:leading-[31px]">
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
        <ul className="cm-container relative grid grid-cols-2 gap-px border-t border-white/15 lg:grid-cols-4">
          {TRUST.map((t) => (
            <li key={t.big} className="px-2 py-6 text-center lg:py-8">
              <strong className="block text-[18px] font-semibold leading-tight lg:text-[22px]">{t.big}</strong>
              <span className="mt-1 block text-[13px] text-white/70 lg:text-[14px]">{t.small}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. O problema agora é nosso */}
      <section className="py-[clamp(64px,8vw,120px)]">
        <Head tag="Por que outsourcing" title="O problema era seu." green="Agora é nosso." text="Equipamento parado, compra cara, insumo em falta, fornecedor que não resolve. No outsourcing, cada uma dessas dores vira responsabilidade da Camasso." />
        <ul className="cm-container mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
          {PAINS.map((p) => (
            <li key={p.after} className="flex flex-col rounded-[24px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
              <p className="flex items-start gap-2.5 text-[15px] leading-[22px] text-[#9a4a3a]">
                <p.icon size={18} className="mt-[2px] shrink-0" />
                <span className="line-through decoration-[#9a4a3a]/40">{p.before}</span>
              </p>
              <span aria-hidden className="my-5 h-px bg-black/10" />
              <p className="flex items-start gap-2.5 text-[20px] font-semibold leading-[26px] text-cm-dark">
                <span className="mt-[3px] flex size-[22px] shrink-0 items-center justify-center rounded-full bg-cm-green text-white">
                  <Check size={14} strokeWidth={3} />
                </span>
                {p.after}
              </p>
              <p className="mt-3 text-[15.5px] leading-[24px] text-cm-text">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. O que está incluso */}
      <section className="cm-page-hero relative isolate overflow-hidden bg-[#012a27] py-[clamp(64px,8vw,120px)]">
        <div aria-hidden className="cm-page-hero-bg absolute inset-0 -z-10" />
        <Head light tag="Nossa solução" title="Um modelo integrado em" green="quatro pilares" text="Equipamentos, insumos, manutenção e gestão numa só solução: controle total da operação, menos custo e mais eficiência." />
        <ul className="cm-container mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" data-reveal>
          {PILLARS.map((p, i) => (
            <li key={p.title} className="rounded-[24px] border border-white/10 bg-white/[0.06] p-7 text-white">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-[14px] bg-cm-green text-cm-footer">
                  <p.icon size={24} />
                </span>
                <span className="text-[14px] font-semibold text-white/40">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-[21px] font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[24px] text-white/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Equipamentos e insumos */}
      <section className="py-[clamp(64px,8vw,120px)]">
        <Head tag="Nossa estrutura de locação" title="Equipamentos que você pode" green="usar com a Camasso" text="Tudo em outsourcing, com manutenção inclusa. Os insumos de fabricação própria entram no mesmo contrato." />
        <ul className="cm-container mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5" data-reveal>
          {EQUIP.map((e, i) => (
            <li key={e.name} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <a href={e.href} className="group block overflow-hidden rounded-[24px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                  <img src={e.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[70%_center] transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
                </div>
                <div className="flex items-start gap-4 p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-cm-green/10 text-cm-green-dark">
                    <e.icon size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] font-semibold text-cm-dark">{e.name}</h3>
                    <p className="mt-1 text-[15px] leading-[22px] text-cm-text">{e.text}</p>
                  </div>
                  <ArrowRight size={20} className="mt-1 shrink-0 text-cm-green-dark transition-transform group-hover:translate-x-1" />
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="cm-container mt-6" data-reveal>
          <div className="flex flex-col gap-4 rounded-[24px] bg-cm-green-dark px-7 py-6 text-white md:flex-row md:items-center md:justify-between">
            <p className="text-[17px] leading-[25px]">
              <strong className="font-semibold">Insumos no mesmo contrato:</strong> fabricação própria, com reposição antes de faltar.
            </p>
            <ul className="flex flex-wrap gap-2">
              {INSUMOS.map((x) => (
                <li key={x.name}>
                  <a href={x.href} className="block rounded-full bg-white/10 px-4 py-2 text-[14.5px] font-medium transition-colors hover:bg-white hover:text-cm-green-dark">
                    {x.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Setores */}
      <section className="bg-white py-[clamp(64px,8vw,120px)]">
        <Head tag="Setores que atendemos" title="Outsourcing para cada" green="tipo de operação" text="Do hospital ao chão de fábrica, adaptamos o modelo à realidade do seu setor." />
        <ul className="cm-container mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" data-reveal>
          {segs.map((s) => (
            <li key={s.slug}>
              <a href={`/${s.slug}/`} className="group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-cm-dark">
                <img src={s.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/20 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 lg:p-5">
                  <span className="text-[15px] font-semibold leading-[20px] text-white lg:text-[17px]">{s.title.split(",")[0]}</span>
                  <ArrowRight size={18} className="shrink-0 text-white transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Plataforma NDD */}
      <section className="py-[clamp(64px,8vw,120px)]">
        <div className="cm-container grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16" data-reveal>
          <div>
            <Pill>Tecnologia NDD</Pill>
            <h2 className={`mt-4 ${H2}`}>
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
          <ul className="grid gap-4 sm:grid-cols-2">
            {NDD.map((n, i) => (
              <li key={n.title} className={`rounded-[24px] p-7 ${i === 0 ? "bg-cm-green-dark text-white" : "bg-white text-cm-dark shadow-[0_2px_14px_rgba(6,31,30,0.06)]"}`}>
                <span className={`flex size-12 items-center justify-center rounded-[14px] ${i === 0 ? "bg-white/15" : "bg-cm-green/10 text-cm-green-dark"}`}>
                  <n.icon size={24} />
                </span>
                <h3 className="mt-10 text-[20px] font-semibold leading-[26px]">{n.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Por que a Camasso */}
      <section className="bg-white py-[clamp(64px,8vw,120px)]">
        <Head tag="Nossos diferenciais" title="Por que fazer outsourcing" green="com a Camasso" />
        <ul className="cm-container mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
          {WHY.map((w) => (
            <li key={w.title} className="rounded-[24px] bg-cm-muted p-7">
              <span className="flex size-12 items-center justify-center rounded-full bg-cm-green-dark text-white">
                <w.icon size={22} />
              </span>
              <h3 className="mt-5 text-[19px] font-semibold text-cm-dark">{w.title}</h3>
              <p className="mt-2 text-[15.5px] leading-[24px] text-cm-text">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Sustentabilidade: ciclo */}
      <section className="py-[clamp(64px,8vw,120px)]">
        <Head tag="Sustentabilidade" title="Eficiência que também" green="reduz desperdício" text="O outsourcing, por natureza, usa melhor cada recurso: menos troca de equipamento, menos insumo desperdiçado e mais controle sobre o impacto." />
        <div className="cm-container mt-12" data-reveal>
          <div className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <span aria-hidden className="pointer-events-none absolute left-[12%] right-[12%] top-[44px] hidden border-t-2 border-dashed border-cm-green/40 lg:block" />
            {SUST.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <span className="relative mx-auto flex size-[88px] items-center justify-center rounded-full bg-white text-cm-green-dark shadow-[0_8px_30px_rgba(6,31,30,0.1)]">
                  <s.icon size={32} strokeWidth={1.6} />
                  <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-cm-green-dark text-[13px] font-bold text-white">{i + 1}</span>
                </span>
                <h3 className="mt-5 text-[18px] font-semibold text-cm-dark">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[260px] text-[15px] leading-[23px] text-cm-text">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Passo a passo */}
      <section id="como-funciona" className="scroll-mt-24 bg-white py-[clamp(64px,8vw,120px)]">
        <Head tag="Como funciona" title="Do primeiro contato à" green="operação assistida" text="Cinco etapas para você ter tudo funcionando, e a Camasso cuidando do resto." />
        <ol className="cm-container mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-4" data-reveal>
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative rounded-[24px] bg-cm-muted p-6">
              <span className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-cm-green">{String(i + 1).padStart(2, "0")}</span>
              <span aria-hidden className="mt-5 block h-px bg-black/10" />
              <s.icon size={22} className="mt-5 text-cm-green-dark" />
              <h3 className="mt-3 text-[18px] font-semibold text-cm-dark">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[23px] text-cm-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 10. Modelos de contratação */}
      <section className="py-[clamp(64px,8vw,120px)]">
        <Head tag="Modelos de contratação" title="O formato que" green="cabe na sua operação" text="Escolhemos juntos o modelo ideal. A composição comercial é fechada caso a caso, com proposta sob medida." />
        <ul className="cm-container mt-12 grid gap-4 md:grid-cols-3 lg:gap-5" data-reveal>
          {MODELS.map((m, i) => (
            <li key={m.title} className={`flex flex-col rounded-[24px] p-8 ${i === 1 ? "bg-cm-green-dark text-white" : "bg-white text-cm-dark shadow-[0_2px_14px_rgba(6,31,30,0.06)]"}`}>
              <span className={`w-fit rounded-full px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] ${i === 1 ? "bg-white/15" : "bg-cm-green/10 text-cm-green-dark"}`}>{m.tag}</span>
              <h3 className="mt-5 text-[24px] font-semibold">{m.title}</h3>
              <p className={`mt-3 flex-1 text-[16px] leading-[25px] ${i === 1 ? "text-white/80" : "text-cm-text"}`}>{m.text}</p>
              <a href={wa(`Olá! Quero entender o modelo de outsourcing "${m.title}".`)} className={`mt-7 inline-flex items-center gap-2 text-[15px] font-semibold ${i === 1 ? "text-white" : "text-cm-green-dark"}`}>
                Quero uma proposta <ArrowRight size={16} />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 11. FAQ */}
      <section className="bg-white py-[clamp(64px,8vw,120px)]">
        <Head tag="Dúvidas frequentes" title="Perguntas sobre" green="outsourcing" />
        <div className="cm-container mt-10" data-reveal>
          <div className="mx-auto max-w-[900px] divide-y divide-black/10 rounded-[24px] bg-cm-muted">
            {OUT_FAQ.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium text-cm-dark [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[20px] leading-none text-cm-green-dark transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 pr-10 text-[16px] leading-[25px] text-cm-text">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Formulário */}
      <ContactForm heading="Vamos desenhar o seu outsourcing?" intro="Conte como é a sua operação e um especialista monta uma proposta sob medida, com ganho operacional e previsibilidade de custo." origem="pagina-outsourcing" defaultTipo="outsourcing" />
    </>
  );
}
