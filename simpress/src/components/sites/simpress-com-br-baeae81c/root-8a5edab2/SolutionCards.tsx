import { SOLUTIONS, S } from "./data";

export function SolutionCards() {
  return (
    <section id="solucoes" className="bg-sp-muted py-[70px]">
      <div className="grid gap-10 px-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:px-10">
        {SOLUTIONS.map((s) => (
          <a key={s.name} href={s.href} className="sp-card block">
            <img src={`${S}/${s.logo}`} alt={s.name} className="h-[35px] w-[157px] object-contain object-left" />
            <strong className="mt-[9px] block text-[14px] font-bold leading-[19.6px] text-[#4f5163]">{s.name}</strong>
            <p className="mt-5 text-[16px] leading-6 text-sp-text">{s.text}</p>
            <span className="relative mt-0 inline-flex h-12 items-center pr-4 font-semibold leading-[44px] text-sp-indigo">
              Saiba mais
              <span className="sp-grad absolute right-0 top-[26px] size-1 rounded-full p-[2px]" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
