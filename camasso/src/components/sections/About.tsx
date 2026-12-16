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
      <div className="cm-container grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] sm:min-h-[360px] lg:min-h-[480px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex flex-col justify-center rounded-[22px] bg-white p-8 shadow-[0_2px_14px_rgba(6,31,30,0.05)] lg:p-12">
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
