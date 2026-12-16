import { SectionTitle } from "./SectionTitle";
import { ABOUT } from "./data";

export function About() {
  const valores = ABOUT.pillars.find((p) => p.title === "Valores");
  const cards = [
    ...ABOUT.stats.map((s) => ({ big: s.big, title: s.small, text: "" })),
    ...ABOUT.pillars.filter((p) => p.title !== "Valores").map((p) => ({ big: "", title: p.title, text: p.text })),
  ];
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <SectionTitle lead="Camasso." rest="Inovação em cada detalhe da produção." />
      <div className="cm-container grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="overflow-hidden rounded-[22px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="aspect-[4/3] h-auto w-full object-cover" />
        </div>
        <div>
          <p className="cm-lead max-w-[560px]">{ABOUT.text}</p>
          {valores && (
            <p className="mt-5 max-w-[560px] text-[16px] leading-[24px] text-cm-text">
              <strong className="font-semibold text-cm-dark">{valores.title}:</strong> {valores.text}
            </p>
          )}
        </div>
      </div>
      <div className="cm-container mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.title} className="rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.05)]">
            {c.big ? (
              <>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-cm-green-dark xl:text-[40px]">{c.big}</p>
                <p className="mt-2 text-[15px] text-cm-text">{c.title}</p>
              </>
            ) : (
              <>
                <h3 className="mb-2 text-[20px] font-semibold tracking-[-0.02em] text-cm-dark">{c.title}</h3>
                <p className="text-[15px] leading-[22px] text-cm-text">{c.text}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
