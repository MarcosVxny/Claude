import { ArrowRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const CARD_W = "w-[78vw] shrink-0 snap-start sm:w-[300px] lg:w-[340px] 2xl:w-[calc((100%-3*20px)/4.25)]";

// Rascunho: títulos e resumos de exemplo, a serem substituídos pelos artigos reais.
const POSTS = [
  { tag: "Pulseiras", image: "/img/blog/pulseiras.webp", title: "Como escolher a pulseira de identificação ideal", text: "Material, tamanho e impressão: o que avaliar para o seu hospital ou evento.", href: "/blog/" },
  { tag: "Etiquetas", image: "/img/blog/etiquetas.webp", title: "Etiqueta térmica direta ou transferência térmica?", text: "Entenda a diferença e qual combina com a durabilidade que você precisa.", href: "/blog/" },
  { tag: "Ribbons", image: "/img/blog/ribbons.webp", title: "Ribbon de cera, misto ou resina: qual usar", text: "Cada ribbon atende uma superfície e uma exigência de resistência.", href: "/blog/" },
  { tag: "Outsourcing", image: "/img/blog/outsourcing.webp", title: "Outsourcing de impressão: quando vale a pena", text: "Menos custo de aquisição e mais previsibilidade para a sua operação.", href: "/blog/" },
  { tag: "Autoatendimento", image: "/img/blog/autoatendimento.webp", title: "Totens e PDVs: autoatendimento que acelera a fila", text: "Como o autoatendimento melhora a experiência no varejo e nos serviços.", href: "/blog/" },
];

export function Blog() {
  return (
    <section id="blog" className="cm-section bg-cm-muted">
      <SectionTitle
        lead="Blog."
        rest="Conteúdo para a sua operação."
        description="Guias práticos sobre identificação, etiquetas, ribbons e autoatendimento."
      />
      <ul className="cm-container no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-2 lg:gap-5" style={{ scrollPaddingInline: "clamp(15px, 4.1vw, 78px)" }}>
        {POSTS.map((p) => (
          <li key={p.title} className={CARD_W} data-reveal="card" style={{ ["--d" as string]: `${POSTS.indexOf(p) * 80}ms` }}>
            <a href={p.href} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)]">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
              </div>
              <div className="p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-cm-green-dark">{p.tag}</p>
                <h3 className="mt-2 text-[18px] font-semibold leading-[24px] tracking-[-0.01em] text-cm-dark">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-[14px] leading-[21px] text-cm-text">{p.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-cm-green-dark">
                  Ler artigo <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
