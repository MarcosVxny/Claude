import { CATEGORIES } from "./data";

export function Categories() {
  return (
    <section id="produtos" className="cm-section bg-cm-muted">
      <div className="cm-container">
        <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
          <div>
            <p className="cm-eyebrow">Produtos</p>
            <h2 className="cm-h2">Aqui tem qualidade Camasso</h2>
          </div>
          <p className="cm-lead max-w-[520px]">
            Conheça nossos produtos desenvolvidos para oferecer soluções completas de identificação.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c) => (
            <a key={c.title} href={c.href} className="cm-card group flex flex-col overflow-hidden">
              <div className="aspect-square overflow-hidden bg-[#eef4f6]">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-cm-dark">{c.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[22px] text-cm-text">{c.text}</p>
                <span className="cm-link mt-5 self-start">Saiba mais</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
