import { SectionTitle } from "./SectionTitle";

type Tone = "light" | "dark" | "bright";

const ITEMS: { year: string; title: string; text: string; tone: Tone }[] = [
  { year: "2006", title: "Nascimento da Camasso", text: "Primeiro escritório.", tone: "light" },
  { year: "2007", title: "Primeiro escritório", text: "Estruturação do primeiro espaço físico Camasso.", tone: "bright" },
  { year: "2010", title: "Primeira planta de fábrica", text: "Produção de etiquetas e rótulos.", tone: "dark" },
  { year: "2014–2015", title: "Expansão fabril", text: "Mudança para uma fábrica maior.", tone: "light" },
  { year: "2016–2017", title: "Setor hospitalar e unitarização", text: "Desenvolvimento das pulseiras hospitalares e entrada no segmento de unitarização.", tone: "bright" },
  { year: "2018", title: "Lançamento e importações", text: "Lançamento oficial das pulseiras no mercado e início das importações.", tone: "dark" },
  { year: "2019", title: "Plano de canais", text: "Início da rede de revendas e expansão de canais em todo o Brasil.", tone: "light" },
  { year: "2022", title: "Mudança para Barueri", text: "Nova sede e estrutura própria para a fábrica.", tone: "bright" },
  { year: "2025", title: "Feira Hospitalar", text: "Participação no maior evento do setor na América Latina.", tone: "dark" },
  { year: "2026", title: "Nova planta fabril", text: "Início da fábrica em Serra (ES).", tone: "light" },
];

const CARD: Record<Tone, string> = {
  light: "bg-white text-cm-dark border border-cm-green-dark/25",
  dark: "bg-cm-green-dark text-white",
  bright: "bg-cm-green text-cm-footer",
};
const PILL: Record<Tone, string> = {
  light: "bg-white text-cm-green-dark border border-cm-green-dark/40",
  dark: "bg-cm-green-dark text-white",
  bright: "bg-cm-green text-cm-footer",
};

function Card({ i }: { i: (typeof ITEMS)[number] }) {
  return (
    <div className={`flex h-[200px] flex-col rounded-[16px] p-3.5 text-center ${CARD[i.tone]}`}>
      <p className="text-[13px] font-bold uppercase leading-[16px] tracking-[0.02em]">{i.title}</p>
      <span aria-hidden className="mx-auto my-2.5 h-px w-4/5 bg-current opacity-30" />
      <p className="text-[11px] font-bold uppercase leading-[14px] tracking-[0.01em] opacity-90">{i.text}</p>
    </div>
  );
}

export function Timeline() {
  return (
    <section id="historia" className="cm-section bg-cm-muted">
      <SectionTitle lead="Mais de 20 anos" rest="de história." />

      {/* Desktop: zigue-zague com conectores tracejados, como no material da linha do tempo */}
      <div className="cm-container hidden xl:block">
        <ol className="relative h-[508px]">
          {ITEMS.map((i, n) => {
            const top = n % 2 === 0;
            const pillTop = top ? 0 : 274;
            const cardTop = pillTop + 34;
            const last = n === ITEMS.length - 1;
            return (
              <li key={i.year}>
                <span
                  className={`absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-1 text-[13px] font-bold ${PILL[i.tone]}`}
                  style={{ left: `${n * 10 + 5}%`, top: pillTop }}
                >
                  {i.year}
                </span>
                <div className="absolute" style={{ left: `calc(${n * 10}% + 6px)`, width: "calc(10% - 12px)", top: cardTop }}>
                  <Card i={i} />
                </div>
                {!last && (
                  <span
                    aria-hidden
                    className={`absolute border-r-2 border-dashed border-cm-green-dark/45 ${top ? "rounded-tr-[28px] border-t-2" : "rounded-br-[28px] border-b-2"}`}
                    style={{
                      left: `calc(${(n + 1) * 10}% - 6px)`,
                      width: "calc(5% + 6px)",
                      top: top ? 134 : 234,
                      height: top ? 140 : 174,
                    }}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Tablet e celular: linha do tempo vertical */}
      <ol className="cm-container relative space-y-4 xl:hidden">
        <span aria-hidden className="absolute bottom-2 left-[calc(clamp(15px,4.1vw,78px)+54px)] top-2 border-l-2 border-dashed border-cm-green-dark/35" />
        {ITEMS.map((i) => (
          <li key={i.year} className="relative flex items-start gap-4">
            <span className={`z-10 mt-4 w-[108px] shrink-0 rounded-full px-2 py-1 text-center text-[13px] font-bold ${PILL[i.tone]}`}>{i.year}</span>
            <div className={`flex-1 rounded-[16px] p-4 ${CARD[i.tone]}`}>
              <p className="text-[13px] font-bold uppercase leading-[18px] tracking-[0.02em]">{i.title}</p>
              <p className="mt-1.5 text-[14px] leading-[20px] opacity-90">{i.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
