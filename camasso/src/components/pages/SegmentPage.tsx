import { Check } from "lucide-react";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { wa } from "@/components/sections/data";
import { LEGACY_HREF, SEGMENT_LIST } from "@/lib/catalog";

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

export function SegmentPage({ seg }: { seg: Seg }) {
  const others = SEGMENT_LIST.filter((s) => s.slug !== seg.slug);
  const target = LEGACY_HREF[seg.href] ?? seg.href;
  return (
    <>
      <PageHero
        title={seg.title}
        description={seg.text}
        crumbs={[{ label: "Home", href: "/" }, { label: "Para sua empresa", href: "/para-sua-empresa/" }, { label: seg.title }]}
      >
        <a href={wa(`Olá! Quero saber o que a Camasso oferece para ${seg.title}.`)} className="cm-btn !bg-cm-green !text-cm-footer">
          Falar com um especialista
        </a>
      </PageHero>
      <section className="cm-section !min-h-0 !justify-start py-[clamp(48px,6vw,96px)]">
        <SectionTitle lead="O que a Camasso" rest="oferece." description="Produtos e serviços indicados para a rotina deste segmento." />
        <ul className="cm-container grid gap-3 sm:grid-cols-2 lg:gap-4" data-reveal>
          {seg.items.map((it) => (
            <li key={it} className="flex items-start gap-3 rounded-[18px] bg-white px-5 py-5 text-[16px] leading-[24px] text-cm-dark shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cm-green text-cm-footer">
                <Check size={14} strokeWidth={3} />
              </span>
              {it}
            </li>
          ))}
        </ul>
        <div className="cm-container mt-8" data-reveal>
          <a href={target} className="cm-btn cm-btn-primary">
            Ver produtos
          </a>
        </div>
      </section>
      <section className="cm-section !min-h-0 !justify-start pb-[clamp(24px,3vw,48px)]">
        <SectionTitle lead="Outros" rest="segmentos." />
        <ul className="cm-container flex flex-wrap gap-2.5" data-reveal>
          {others.map((s) => (
            <li key={s.slug}>
              <a href={`/para-sua-empresa/${s.slug}/`} className="block rounded-full bg-white px-4 py-2.5 text-[14.5px] font-medium text-cm-dark shadow-[0_2px_10px_rgba(6,31,30,0.06)] transition-colors hover:bg-cm-green-dark hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
