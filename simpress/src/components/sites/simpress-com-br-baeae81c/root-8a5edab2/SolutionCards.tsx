import { SOLUTIONS, S } from "./data";

export function SolutionCards() {
  return (
    <section id="solucoes" className="sp-section bg-sp-muted">
      <div className="sp-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {SOLUTIONS.map((s) => (
          <a key={s.name} href={s.href} className="sp-card flex flex-col !p-8">
            <img src={`${S}/${s.logo}`} alt={s.name} className="h-[35px] w-[157px] object-contain object-left" />
            <strong className="mt-3 block text-[14px] font-medium leading-[19.6px] text-sp-dark">{s.name}</strong>
            <p className="mt-4 flex-1 text-[15px] leading-[22px] text-sp-text">{s.text}</p>
            <span className="sp-link mt-6 self-start">Saiba mais</span>
          </a>
        ))}
      </div>
    </section>
  );
}
