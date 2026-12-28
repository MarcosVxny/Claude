import {
  Accessibility,
  ArrowRight,
  Barcode,
  Boxes,
  Building2,
  Cable,
  CalendarClock,
  Droplets,
  Factory,
  FlaskConical,
  GraduationCap,
  Hand,
  Hospital,
  Laptop,
  Lock,
  MonitorSmartphone,
  Package,
  PackageCheck,
  Palette,
  Pill,
  Plug,
  Presentation,
  Printer,
  Receipt,
  RefreshCw,
  Ruler,
  ScanLine,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Snowflake,
  Sparkles,
  Store,
  Syringe,
  Tag,
  Ticket,
  Truck,
  Users,
  Wallet,
  Watch,
  Wrench,
  Headset,
  Route,
  Feather,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/lib/catalog";
import { SEGMENT_LIST, productsOf } from "@/lib/catalog";
import { CATEGORY_CONTENT, type InfoIcon } from "@/lib/categoryContent";
import { FaqList } from "../FaqList";
import { SustainSection } from "../outsourcing/SustainSection";
import { Chooser } from "./Chooser";

const ICONS: Record<InfoIcon, LucideIcon> = {
  tag: Tag,
  pulseira: Watch,
  cupom: Receipt,
  patrimonio: Building2,
  caixa: Package,
  fila: Users,
  senha: Ticket,
  triagem: Route,
  loja: Store,
  acessivel: Accessibility,
  integra: Plug,
  caixaReg: ShoppingCart,
  android: Smartphone,
  robusto: ShieldCheck,
  reuniao: Presentation,
  aula: GraduationCap,
  toque: Hand,
  conexao: Cable,
  equipe: Users,
  suporte: Headset,
  troca: RefreshCw,
  carteira: Wallet,
  manutencao: Wrench,
  fabrica: Factory,
  entrega: Truck,
  medida: Ruler,
  barcode: Barcode,
  agua: Droplets,
  pele: Feather,
  cadeado: Lock,
  cores: Palette,
  frio: Snowflake,
  hospital: Hospital,
  industria: Boxes,
  quimico: FlaskConical,
  impressora: Printer,
  nitidez: Sparkles,
  reposicao: PackageCheck,
  dose: Pill,
  farmacia: Syringe,
  rastreio: ScanLine,
  maquina: MonitorSmartphone,
  notebook: Laptop,
  atualizado: CalendarClock,
};
void ShoppingBag;

const H2 =
  "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]";
const PAD = "py-[clamp(64px,8vw,120px)]";
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

function Head({
  title,
  green,
  text,
}: {
  title: string;
  green: string;
  text?: string;
}) {
  return (
    <div className="cm-container text-center" data-reveal>
      <h2 className={`mx-auto max-w-[900px] ${H2}`}>
        {title} <span className="text-cm-green-dark">{green}</span>
      </h2>
      {text && (
        <p className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text">
          {text}
        </p>
      )}
    </div>
  );
}

/** Parte de cima da página de categoria: o que é e o que faz pelo negócio, qual escolher, por que a Camasso e setores. */
export function CategoryInfoTop({ category }: { category: Category }) {
  const c = CATEGORY_CONTENT[category.slug];
  if (!c) return null;
  const base = `/${category.family}/${category.slug}/`;
  const segSlugs =
    c.sectors ??
    Array.from(
      new Set(productsOf(category.slug).flatMap((p) => p.segmentos ?? [])),
    );
  const segs = SEGMENT_LIST.filter((s) => segSlugs.includes(s.slug)).slice(
    0,
    8,
  );
  const hasModels = productsOf(category.slug).length > 0;
  return (
    <>
      {/* 1. O que é e o que faz pelo seu negócio */}
      <section className={PAD}>
        <div className="cm-container grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <h2 className={H2}>
              {c.intro.title}{" "}
              <span className="text-cm-green-dark">{c.intro.green}</span>
            </h2>
            <p className="mt-5 text-pretty text-[17px] leading-[28px] text-cm-text lg:text-[18px] lg:leading-[30px]">
              {c.intro.text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {hasModels && (
                <a href="#modelos" className="cm-btn cm-btn-primary">
                  Ver modelos <ArrowRight size={18} />
                </a>
              )}
              <a
                href="#contato"
                className={`cm-btn ${hasModels ? "cm-btn-outline" : "cm-btn-primary"}`}
              >
                Falar com especialista
              </a>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {c.uses.map((u, i) => {
              const Icon = ICONS[u.icon];
              return (
                <li key={u.title} data-reveal="card" style={d(i * 90)}>
                  <div className="group h-full rounded-[24px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[background-color,box-shadow] duration-500 hover:bg-cm-green-dark hover:shadow-[0_20px_50px_rgba(0,133,66,0.25)]">
                    <span
                      className="cm-float flex size-12 items-center justify-center rounded-[14px] bg-cm-green/10 text-cm-green-dark transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white"
                      style={{ animationDelay: `${i * 0.4}s` }}
                    >
                      <Icon size={24} />
                    </span>
                    <h3 className="mt-5 text-[18px] font-semibold text-cm-dark transition-colors duration-500 group-hover:text-white">
                      {u.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[23px] text-cm-text transition-colors duration-500 group-hover:text-white/85">
                      {u.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Qual escolher */}
      {c.chooser && (
        <section className={PAD}>
          <Head
            title={c.chooser.title}
            green={c.chooser.green}
            text={c.chooser.text}
          />
          <Chooser options={c.chooser.options} base={base} />
        </section>
      )}

      {/* 3. Por que a Camasso (faixa escura com o grid) */}
      <section
        className={`cm-grid-w relative isolate overflow-hidden bg-[#012a27] ${PAD}`}
      >
        <div className="cm-container text-center" data-reveal>
          <h2 className={`mx-auto max-w-[900px] ${H2} !text-white`}>
            {c.why.title} <span className="text-cm-green">{c.why.green}</span>
          </h2>
        </div>
        <ul
          className={`cm-container mt-12 grid gap-4 sm:grid-cols-2 lg:gap-5 ${c.why.items.length % 3 === 0 ? "lg:grid-cols-3" : c.why.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}
        >
          {c.why.items.map((w, i) => {
            const Icon = ICONS[w.icon];
            return (
              <li key={w.title} data-reveal="card" style={d((i % 3) * 100)}>
                <div className="cm-glass-dark group relative h-full overflow-hidden rounded-[24px] border border-white/10 p-7 text-white transition-[border-color,background-color] duration-500 hover:border-cm-green/60 hover:bg-cm-green-dark">
                  <span
                    aria-hidden
                    className="absolute -right-3 -top-7 text-[120px] font-bold leading-none text-white/[0.05]"
                  >
                    {i + 1}
                  </span>
                  <span
                    className="cm-float relative flex size-12 items-center justify-center rounded-[14px] bg-cm-green text-cm-footer transition-colors duration-500 group-hover:bg-white group-hover:text-cm-green-dark"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="relative mt-5 text-[19px] font-semibold">
                    {w.title}
                  </h3>
                  <p className="relative mt-2 text-[15.5px] leading-[24px] text-white/75 transition-colors duration-500 group-hover:text-white/90">
                    {w.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 4. Setores */}
      {segs.length > 0 && (
        <section className={PAD}>
          <Head
            title="Presente em cada"
            green="tipo de operação"
            text={`Onde ${category.name.toLowerCase()} da Camasso já fazem diferença.`}
          />
          <ul
            className={`cm-container mt-12 grid grid-cols-2 gap-3 lg:gap-4 ${segs.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
          >
            {segs.map((s, i) => (
              <li key={s.slug} data-reveal="card" style={d((i % 4) * 80)}>
                <a
                  href={`/${s.slug}/`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-cm-dark"
                >
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover object-[center_35%]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/20 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 lg:p-5">
                    <span className="text-[15px] font-semibold leading-[20px] text-white lg:text-[17px]">
                      {s.title.split(",")[0]}
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#1f4b45] text-white transition-all group-hover:bg-cm-green group-hover:text-cm-footer">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* título da listagem */}
      {hasModels && (
        <div
          id="modelos"
          className="cm-container scroll-mt-24 pt-[clamp(48px,6vw,96px)] text-center"
          data-reveal
        >
          <h2 className={`mx-auto max-w-[900px] ${H2}`}>
            Conheça os <span className="text-cm-green-dark">modelos</span>
          </h2>
        </div>
      )}
    </>
  );
}

/** Parte de baixo: sustentabilidade (só o que usa insumo) e dúvidas frequentes. */
export function CategoryInfoBottom({ category }: { category: Category }) {
  const c = CATEGORY_CONTENT[category.slug];
  if (!c) return null;
  return (
    <>
      {c.sustain && <SustainSection />}
      <section className={c.sustain ? "pb-[clamp(64px,8vw,120px)]" : PAD}>
        <Head title={`Dúvidas sobre`} green={category.name.toLowerCase()} />
        <div className="cm-container mt-10" data-reveal>
          <FaqList items={c.faq} className="mx-auto max-w-[900px]" />
        </div>
      </section>
    </>
  );
}
