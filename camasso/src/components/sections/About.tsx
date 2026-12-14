import { ABOUT } from "./data";

export function About() {
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <div className="cm-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="overflow-hidden rounded-[14px]">
          <img src={ABOUT.image} alt="Equipe Camasso em operação" loading="lazy" className="aspect-[4/3] h-auto w-full object-cover" />
        </div>
        <div>
          <p className="cm-eyebrow">{ABOUT.eyebrow}</p>
          <h2 className="cm-h2 mb-6">{ABOUT.title}</h2>
          <p className="cm-lead max-w-[560px]">{ABOUT.text}</p>
          <dl className="mt-8 flex gap-12">
            {ABOUT.stats.map((s) => (
              <div key={s.small}>
                <dt className="text-[32px] font-semibold tracking-[-0.03em] text-cm-dark xl:text-[40px]">{s.big}</dt>
                <dd className="mt-1 text-[14px] text-cm-text">{s.small}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="cm-container mt-10 grid gap-4 lg:grid-cols-3">
        {ABOUT.pillars.map((p) => (
          <div key={p.title} className="cm-card p-8">
            <h3 className="mb-3 text-[20px] font-semibold tracking-[-0.02em] text-cm-dark">{p.title}</h3>
            <p className="text-[15px] leading-[22px] text-cm-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
