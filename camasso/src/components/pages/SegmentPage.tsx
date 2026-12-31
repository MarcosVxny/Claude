import {
  ArrowRight, BadgeCheck, Barcode, Briefcase, ChefHat, ClipboardList, ConciergeBell, Disc3, Factory, GraduationCap, Hotel, Landmark, Laptop, Leaf,
  Library, MonitorSmartphone, PackageSearch, Pill, Presentation, Printer, Recycle, ScanBarcode, ShieldCheck, Stethoscope, Store, Tag, Ticket, Truck, Warehouse, Watch, Wrench, type LucideIcon,
} from "lucide-react";
import { PageHero } from "./PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { DIFERENCIAIS, SEGMENT_CONTENT, type IconKey } from "@/lib/segmentPages";
import { SustainSection } from "./outsourcing/SustainSection";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { SEGMENT_LIST } from "@/lib/catalog";

type Seg = (typeof SEGMENT_LIST)[number];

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
  return (
    <>
      {/* Hero: foto do segmento à direita, texto sobre o verde escuro */}
      <section className="relative isolate overflow-hidden bg-[#012a27] text-white">
        <img src={seg.image} alt={seg.title} className="absolute inset-0 -z-20 size-full object-cover object-[center_30%] md:left-auto md:right-0 md:w-[60%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(1,42,39,.55)_0%,rgba(1,42,39,.8)_45%,#012a27_80%)] md:bg-[linear-gradient(90deg,#012a27_0%,#012a27_40%,rgba(1,42,39,.6)_58%,rgba(1,42,39,.05)_100%)]" />
        <div className="cm-container flex min-h-[620px] flex-col justify-end pb-14 pt-[140px] md:min-h-[600px] md:justify-center md:pb-20 lg:min-h-[660px]">
          <div className="max-w-[620px]">
            <h1 className="text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[48px] lg:text-[58px]">{c.heroTitle}</h1>
            <p className="mt-5 max-w-[560px] text-pretty text-[17px] leading-[26px] text-white/85 lg:text-[19px] lg:leading-[29px]">{c.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contato" className="cm-btn !bg-cm-green !text-cm-footer">
                Fale com nossos especialistas <ArrowRight size={18} />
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
                  <img src={st.image} alt={st.title} loading="lazy" className={`aspect-[16/11] w-full rounded-[26px] object-cover lg:w-[80%] ${odd ? "lg:ml-auto" : ""}`} />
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
        <ul className="cm-container mt-10 grid gap-4 md:grid-cols-3 lg:gap-5">
          {c.advantages.map((a, i) => (
            <li key={a.title} data-reveal="card" style={{ ["--d" as string]: `${i * 100}ms` }} className="group rounded-[22px] bg-white p-7 transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(15,179,75,0.25)]">
              <h3 className="text-[20px] font-semibold text-cm-dark">{a.title}</h3>
              <span className="mt-3 block h-[3px] w-12 rounded-full bg-cm-green transition-[width] duration-500 group-hover:w-24" />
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

      {/* O que fornecemos: ícones, sem fotos de produto; cada item tem só o botão para a página da categoria */}
      <section className="py-[clamp(56px,7vw,110px)]">
        <Heading title={c.solutionsTitle} text="Equipamentos em outsourcing, com suporte técnico no estado de São Paulo, e insumos de fabricação própria entregues em todo o Brasil." />
        <ul className="cm-container mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {c.solutions.map((x, i) => {
            const Icon = ICONS[x.icon];
            return (
              <li key={x.title} data-reveal="card" style={{ ["--d" as string]: `${(i % 3) * 100}ms` }} className="group flex flex-col rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[background-color,box-shadow] duration-500 hover:bg-cm-green-dark hover:shadow-[0_20px_50px_rgba(0,133,66,0.25)]">
                <span className="cm-float block w-fit" style={{ animationDelay: `${i * 0.35}s` }}>
                  <Icon className="size-10 text-cm-green-dark transition-colors duration-500 group-hover:text-white" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold leading-[24px] text-cm-dark transition-colors duration-500 group-hover:text-white">{x.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[24px] text-cm-text transition-colors duration-500 group-hover:text-white/85">{x.text}</p>
                {x.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {x.links.map((l) => (
                      <a key={l.href} href={l.href} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cm-green-dark/30 px-4 text-[14px] font-semibold text-cm-green-dark transition-colors duration-500 hover:!bg-white hover:!text-cm-green-dark group-hover:border-white/60 group-hover:text-white">
                        {l.label} <ArrowRight size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Diferenciais */}
      <section className="py-[clamp(56px,7vw,110px)]">
        <Heading title="Diferenciais Camasso" text="Cuidamos dos equipamentos e dos insumos para você investir no crescimento do seu negócio." />
        <ul className="cm-container mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {DIFERENCIAIS.map((d, i) => {
            const Icon = ICONS[d.icon];
            return (
              <li key={d.title} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className="group rounded-[22px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[background-color] duration-500 hover:bg-cm-green-dark">
                <span className="cm-float flex size-12 items-center justify-center rounded-full bg-cm-green-dark text-white transition-colors duration-500 group-hover:bg-white group-hover:text-cm-green-dark" style={{ animationDelay: `${i * 0.4}s` }}>
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 text-[17px] font-semibold leading-[22px] text-cm-dark transition-colors duration-500 group-hover:text-white">{d.title}</h3>
                <p className="mt-2 text-[14.5px] leading-[22px] text-cm-text transition-colors duration-500 group-hover:text-white/85">{d.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Sustentabilidade: o mesmo ciclo animado da página de Outsourcing */}
      <SustainSection />

      {/* Outros segmentos */}
      <section className="pb-[clamp(40px,5vw,72px)]">
        <div className="cm-container" data-reveal>
          <p className="text-[15px] font-medium text-cm-dark">Outros segmentos</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {others.map((s) => (
              <li key={s.slug}>
                <a href={`/${s.slug}/`} className="block rounded-full bg-white px-4 py-2.5 text-[14.5px] font-medium text-cm-dark shadow-[0_2px_10px_rgba(6,31,30,0.06)] transition-colors hover:bg-cm-green-dark hover:text-white">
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
