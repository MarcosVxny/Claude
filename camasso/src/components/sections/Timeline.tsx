import { SectionTitle } from "./SectionTitle";

const ITEMS: { year: string; title: string; text: string }[] = [
  { year: "2006", title: "Nascimento da Camasso", text: "Primeiro escritório." },
  { year: "2007", title: "Primeiro escritório", text: "Estruturação do primeiro espaço físico Camasso." },
  { year: "2010", title: "Primeira planta de fábrica", text: "Produção de etiquetas e rótulos." },
  { year: "2014–2015", title: "Expansão fabril", text: "Mudança para uma fábrica maior." },
  { year: "2016–2017", title: "Setor hospitalar e unitarização", text: "Desenvolvimento das pulseiras hospitalares e entrada no segmento de unitarização." },
  { year: "2018", title: "Lançamento e importações", text: "Lançamento oficial das pulseiras no mercado e início das importações." },
  { year: "2019", title: "Plano de canais", text: "Início da rede de revendas e expansão de canais em todo o Brasil." },
  { year: "2022", title: "Mudança para Barueri", text: "Nova sede e estrutura própria para a fábrica." },
  { year: "2025", title: "Feira Hospitalar", text: "Participação no maior evento do setor na América Latina." },
  { year: "2026", title: "Nova planta fabril", text: "Início da fábrica em Serra (ES)." },
];

export function Timeline() {
  return (
    <section id="historia" className="cm-section bg-cm-muted">
      <SectionTitle lead="Mais de 20 anos" rest="de história." />

      {/* Desktop: linha horizontal, círculos sobre a linha e texto abaixo */}
      <div className="cm-container hidden xl:block">
        <ol data-reveal="line" className="relative grid grid-cols-10 gap-x-4">
          <span aria-hidden className="tl-line absolute left-[5%] right-[5%] top-[13px] h-[3px] rounded-full bg-cm-green-dark/40" />
          {ITEMS.map((i, n) => {
            const last = n === ITEMS.length - 1;
            return (
              <li key={i.year} className="tl-item relative flex flex-col items-center text-center" style={{ ["--d" as string]: `${n * 130}ms` }}>
                <span
                  aria-hidden
                  className={`tl-dot relative z-10 size-7 rounded-full border-[5px] border-cm-green-dark ${last ? "bg-cm-green" : "bg-white"}`}
                />
                <p className="mt-5 text-[20px] font-semibold leading-none tracking-[-0.02em] text-cm-green-dark">{i.year}</p>
                <h3 className="mt-2.5 text-[15px] font-semibold leading-[20px] text-cm-dark">{i.title}</h3>
                <p className="mt-1.5 text-[13px] leading-[19px] text-cm-text">{i.text}</p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Tablet e celular: linha vertical */}
      <ol data-reveal="line" className="cm-container relative space-y-7 xl:hidden">
        <span aria-hidden className="absolute bottom-2 top-2 w-[3px] rounded-full bg-cm-green-dark/40" style={{ left: "calc(clamp(15px,4.1vw,78px) + 12px)" }} />
        {ITEMS.map((i, n) => {
          const last = n === ITEMS.length - 1;
          return (
            <li key={i.year} className="tl-item relative flex items-start gap-5" style={{ ["--d" as string]: `${n * 90}ms` }}>
              <span aria-hidden className={`tl-dot relative z-10 mt-0.5 size-[27px] shrink-0 rounded-full border-[5px] border-cm-green-dark ${last ? "bg-cm-green" : "bg-white"}`} />
              <div>
                <p className="text-[20px] font-semibold leading-none tracking-[-0.02em] text-cm-green-dark">{i.year}</p>
                <h3 className="mt-2 text-[16px] font-semibold leading-[22px] text-cm-dark">{i.title}</h3>
                <p className="mt-1 text-[14px] leading-[21px] text-cm-text">{i.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
