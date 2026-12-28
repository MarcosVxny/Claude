import {
  ArrowRight, BadgeCheck, Barcode, Briefcase, ChefHat, ClipboardList, ConciergeBell, Disc3, Factory, GraduationCap, Hotel, Landmark, Laptop, Leaf,
  Library, MonitorSmartphone, PackageSearch, Pill, Presentation, Printer, Recycle, ScanBarcode, ShieldCheck, Stethoscope, Store, Tag, Ticket, Truck, Warehouse, Watch, Wrench, type LucideIcon,
} from "lucide-react";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { ContactForm } from "@/components/sections/ContactForm";
import { DIFERENCIAIS, SEGMENT_CONTENT, SUSTENTABILIDADE, type IconKey } from "@/lib/segmentPages";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { wa } from "@/components/sections/data";
import { SEGMENT_LIST } from "@/lib/catalog";

type Seg = (typeof SEGMENT_LIST)[number];

export function SegmentsHub() {
  return (
    <>
      <PageHero
        title="Soluções para a sua empresa."
        description="Cada segmento tem uma rotina e uma exigência de identificação. Veja o que a Camasso entrega para o seu."
        crumbs={[{ label: "Home", href: "/" }, { label: "Para sua empresa" }]}
      />
      <section className="cm-section !min-h-0 !justify-start py-[clamp(48px,6vw,96px)]">
        <ul className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
          {SEGMENT_LIST.map((s) => (
            <li key={s.slug}>
              <a href={`/para-sua-empresa/${s.slug}/`} className="group relative block aspect-[16/11] overflow-hidden rounded-[22px] bg-cm-dark">
                <img src={s.image.replace("/segmentos/", "/segmentos-wide/")} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/15 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block text-[20px] font-semibold leading-[24px] text-white">{s.title}</span>
                  <span className="mt-1 line-clamp-2 block text-[14px] leading-[20px] text-white/80">{s.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

const ICONS: Record<IconKey, LucideIcon> = {
  totem: MonitorSmartphone, pulseira: Watch, etiqueta: Tag, impressora: Printer, pdv: ScanBarcode, tela: Presentation, notebook: Laptop, ribbon: Disc3,
  unitarizacao: Pill, recepcao: ConciergeBell, exame: Stethoscope, farmacia: Pill, escritorio: Briefcase, estoque: Warehouse, caminhao: Truck,
  fabrica: Factory, loja: Store, cozinha: ChefHat, hotel: Hotel, evento: Ticket, escola: GraduationCap, biblioteca: Library, cidadao: Landmark,
  patrimonio: Barcode, inventario: ClipboardList, seguranca: Wrench,
};
const SUST_ICONS = [BadgeCheck, Recycle, Leaf, ShieldCheck];

/** Título de seção centralizado das páginas de segmento (parte verde + resto). */
function Heading({ title, text, light = false }: { title: string; text?: string; light?: boolean }) {
  return (
    <div className="cm-container text-center" data-reveal>
      <h2 className={`mx-auto max-w-[860px] text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[38px] lg:text-[44px] ${light ? "text-white" : "text-cm-dark"}`}>{title}</h2>
      {text && <p className={`mx-auto mt-3 max-w-[640px] text-pretty text-[17px] leading-[26px] ${light ? "text-white/80" : "text-cm-text"}`}>{text}</p>}
    </div>
  );
}

/**
 * Página de segmento no modelo Simpress (v115): fala que a Camasso atende o setor de ponta a ponta, SEM listar produtos.
 * Hero com foto → jornada (foto + card + ícone, alternando) → vantagens (faixa escura) → o que fornecemos (ícones, sem foto)
 * → diferenciais → sustentabilidade → outros segmentos → formulário.
 */
export function SegmentPage({ seg }: { seg: Seg }) {
  const c = SEGMENT_CONTENT[seg.slug];
  const others = SEGMENT_LIST.filter((s) => s.slug !== seg.slug);
  const msg = `Olá! Quero saber o que a Camasso oferece para o segmento ${seg.title}.`;
  return (
    <>
      {/* Hero: foto do segmento à direita, texto sobre o verde escuro */}
      <section className="relative isolate overflow-hidden bg-[#012a27] text-white">
        <img src={seg.image} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:left-auto md:right-0 md:w-[60%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(1,42,39,.55)_0%,rgba(1,42,39,.8)_45%,#012a27_80%)] md:bg-[linear-gradient(90deg,#012a27_0%,#012a27_40%,rgba(1,42,39,.6)_58%,rgba(1,42,39,.05)_100%)]" />
        <div className="cm-container flex min-h-[620px] flex-col justify-end pb-14 pt-[140px] md:min-h-[600px] md:justify-center md:pb-20 lg:min-h-[660px]">
          <div className="max-w-[620px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/90 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-cm-green" />
              {c.tag}
            </span>
            <h1 className="mt-5 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[48px] lg:text-[58px]">{c.heroTitle}</h1>
            <p className="mt-5 max-w-[560px] text-pretty text-[17px] leading-[26px] text-white/85 lg:text-[19px] lg:leading-[29px]">{c.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contato" className="cm-btn !bg-cm-green !text-cm-footer">
                Fale com nossos especialistas <ArrowRight size={18} />
              </a>
              <a href={wa(msg)} className="cm-btn border border-white/40 !bg-transparent !text-white hover:!bg-white/10">
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Jornada */}
      <section className="py-[clamp(56px,7vw,110px)]">
        <Heading title={c.journeyTitle} text={c.journeyText} />
        <ol className="cm-container mt-12 space-y-14 lg:mt-16 lg:space-y-20">
          {c.steps.map((st, i) => {
            const Icon = ICONS[st.icon];
            const odd = i % 2 === 1;
            return (
              <li key={st.title} data-reveal className="grid items-center gap-6 lg:grid-cols-2 lg:gap-0">
                <div className={`relative ${odd ? "lg:order-2" : ""}`}>
                  <img src={st.image} alt="" loading="lazy" className={`aspect-[16/11] w-full rounded-[26px] object-cover lg:w-[80%] ${odd ? "lg:ml-auto" : ""}`} />
                  <div className={`relative mx-4 -mt-20 rounded-[20px] bg-white p-6 shadow-[0_10px_40px_rgba(6,31,30,0.12)] sm:mx-8 lg:absolute lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[58%] lg:-translate-y-1/2 lg:p-7 ${odd ? "lg:left-0" : "lg:right-[-6%]"}`}>
                    <p className="text-[16px] font-semibold leading-[24px] text-cm-dark">{st.lead}</p>
                    <ul className="mt-4 space-y-2">
                      {st.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[15px] leading-[22px] text-cm-text">
                          <span className="mt-[8px] size-1.5 shrink-0 rounded-full bg-cm-green" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={`flex items-center gap-5 lg:flex-col lg:items-start ${odd ? "lg:order-1 lg:pr-[14%]" : "lg:pl-[18%]"}`}>
                  <span className="flex size-[64px] shrink-0 items-center justify-center rounded-[20px] bg-cm-green/10 text-cm-green-dark lg:size-[96px] lg:rounded-[28px]">
                    <Icon className="size-8 lg:size-12" strokeWidth={1.5} />
                  </span>
                  <div>
                    <span className="text-[14px] font-semibold tracking-[0.08em] text-cm-green-dark">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-balance text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark lg:text-[36px]">{st.title}</h3>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Vantagens */}
      <section className="cm-page-hero relative isolate overflow-hidden bg-[#012a27] py-[clamp(56px,7vw,100px)]">
        <div aria-hidden className="cm-page-hero-bg absolute inset-0 -z-10" />
        <Heading title="Vantagens" text="Descubra como ajudamos o seu negócio com equipamentos, insumos e serviços pensados para o seu setor." light />
        <ul className="cm-container mt-10 grid gap-4 md:grid-cols-3 lg:gap-5" data-reveal>
          {c.advantages.map((a) => (
            <li key={a.title} className="rounded-[22px] bg-white p-7">
              <h3 className="text-[20px] font-semibold text-cm-dark">{a.title}</h3>
              <span className="mt-3 block h-[3px] w-12 rounded-full bg-cm-green" />
              <p className="mt-4 text-[15.5px] leading-[24px] text-cm-text">{a.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <a href="#contato" className="cm-btn border border-white/40 !bg-transparent !text-white hover:!bg-white/10">
            Solicite um contato <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* O que fornecemos: só ícones, sem fotos de produto */}
      <section className="py-[clamp(56px,7vw,110px)]">
        <Heading title={c.solutionsTitle} text="Equipamentos em outsourcing e insumos de fabricação própria, com suporte em todo o Brasil." />
        <ul className="cm-container mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
          {c.solutions.map((x) => {
            const Icon = ICONS[x.icon];
            return (
              <li key={x.title} className="rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                <Icon className="size-10 text-cm-green-dark" strokeWidth={1.5} />
                <h3 className="mt-5 text-[19px] font-semibold leading-[24px] text-cm-dark">{x.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[24px] text-cm-text">{x.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Diferenciais */}
      <section className="bg-white py-[clamp(56px,7vw,110px)]">
        <Heading title="Diferenciais Camasso" text="Cuidamos dos equipamentos e dos insumos para você investir no crescimento do seu negócio." />
        <ul className="cm-container mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4" data-reveal>
          {DIFERENCIAIS.map((d) => {
            const Icon = ICONS[d.icon];
            return (
              <li key={d.title} className="rounded-[22px] bg-cm-muted p-6">
                <span className="flex size-12 items-center justify-center rounded-full bg-cm-green-dark text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold leading-[22px] text-cm-dark">{d.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[22px] text-cm-text">{d.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Sustentabilidade */}
      <section className="py-[clamp(56px,7vw,110px)]">
        <div className="cm-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16" data-reveal>
          <img src="/img/valores/fachada-drone.webp" alt="Sede da Camasso em Barueri (SP)" loading="lazy" className="aspect-[4/3] w-full rounded-[26px] object-cover" />
          <div>
            <span className="flex size-12 items-center justify-center rounded-full bg-cm-green/15 text-cm-green-dark">
              <Leaf size={24} />
            </span>
            <h2 className="mt-5 text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[38px] lg:text-[44px]">Sustentabilidade</h2>
            <p className="mt-4 text-pretty text-[17px] leading-[27px] text-cm-text">
              Tecnologia que dura mais, consome menos e tem destino correto no fim da vida útil. Sustentabilidade faz parte do que fornecemos e de como operamos.
            </p>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2">
              {SUSTENTABILIDADE.map((x, i) => {
                const Icon = SUST_ICONS[i % SUST_ICONS.length];
                return (
                  <li key={x.title}>
                    <Icon size={22} className="text-cm-green-dark" />
                    <h3 className="mt-2 text-[17px] font-semibold text-cm-dark">{x.title}</h3>
                    <p className="mt-1 text-[14.5px] leading-[22px] text-cm-text">{x.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Outros segmentos */}
      <section className="pb-[clamp(40px,5vw,72px)]">
        <div className="cm-container" data-reveal>
          <p className="text-[15px] font-medium text-cm-dark">Outros segmentos</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <a href={`/para-sua-empresa/${s.slug}/`} className="block rounded-full bg-white px-4 py-2.5 text-[14.5px] font-medium text-cm-dark shadow-[0_2px_10px_rgba(6,31,30,0.06)] transition-colors hover:bg-cm-green-dark hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactForm heading={c.closing} intro={c.closingText} origem={`segmento-${seg.slug}`} />
    </>
  );
}
