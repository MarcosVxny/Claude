import { ArrowRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { BLOG_CATS, POSTS as LATEST } from "@/lib/blog";

const CARD_W = "w-[78vw] shrink-0 snap-start sm:w-[300px] lg:w-[340px] 2xl:w-[calc((100%-3*20px)/4.25)]";

// na home: o artigo mais recente de cada tema
const POSTS = BLOG_CATS.map((c) => LATEST.find((p) => p.cat === c)!).map((p) => ({ tag: p.cat, image: p.image, alt: p.alt, title: p.title, text: p.excerpt, href: `/blog/${p.slug}/` }));

export function Blog() {
  return (
    <section id="blog" className="cm-section">
      <SectionTitle
        lead="Blog."
        rest="Conteúdo para a sua operação."
        description="Guias práticos sobre identificação, etiquetas, ribbons e autoatendimento."
      />
      <ul className="cm-container no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-2 lg:gap-5" style={{ scrollPaddingInline: "var(--cm-gx)" }}>
        {POSTS.map((p) => (
          <li key={p.title} className={CARD_W} data-reveal="card" style={{ ["--d" as string]: `${POSTS.indexOf(p) * 80}ms` }}>
            <a href={p.href} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)]">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.image} alt={p.alt ?? p.title} loading="lazy" className="size-full bg-white object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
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
      <div className="cm-container mt-8 flex justify-center">
        <a href="/blog/" className="cm-btn cm-btn-primary inline-flex items-center gap-2">
          Ver todos os artigos <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
