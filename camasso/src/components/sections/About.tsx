import { ArrowUpRight } from "lucide-react";

const NUMBERS = [
  { big: "2006", small: "ano de fundação", dark: true },
  { big: "+10 mil", small: "produtos por mês", dark: false },
  { big: "3", small: "certificações ISO", dark: false },
  { big: "Brasil", small: "atendimento nacional", dark: true },
];

const STATS = [
  { big: "20 anos", small: "de experiência em identificação" },
  { big: "2.500+", small: "clientes atendidos" },
  { big: "800+", small: "parceiros em todo o país" },
];

type Photo = { src: string; alt: string; pos: string; size: string; rot: string; ratio: string };
const PHOTOS: Photo[] = [
  { src: "fachada-drone", alt: "Sede da Camasso em Barueri", pos: "left-[3%] top-[0px]", size: "w-[150px] 2xl:w-[200px]", rot: "-rotate-[7deg]", ratio: "aspect-[4/3]" },
  { src: "feira-estande", alt: "Estande da Camasso em feira", pos: "left-0 top-[150px] 2xl:top-[160px]", size: "w-[110px] 2xl:w-[140px]", rot: "rotate-[6deg]", ratio: "aspect-[3/4]" },
  { src: "fabrica-selfie", alt: "Equipe da fábrica da Camasso", pos: "left-[9%] top-[235px] 2xl:top-[250px]", size: "w-[140px] 2xl:w-[190px]", rot: "-rotate-[5deg]", ratio: "aspect-[4/3]" },
  { src: "feira-equipe", alt: "Equipe Camasso em feira", pos: "right-[6%] top-[0px]", size: "w-[115px] 2xl:w-[150px]", rot: "rotate-[7deg]", ratio: "aspect-[3/4]" },
  { src: "escritorio-azul", alt: "Equipe do escritório da Camasso", pos: "right-0 top-[140px] 2xl:top-[150px]", size: "w-[120px] 2xl:w-[155px]", rot: "-rotate-[6deg]", ratio: "aspect-[3/4]" },
  { src: "equipe-rosa", alt: "Equipe da fábrica da Camasso", pos: "right-[9%] top-[225px] 2xl:top-[235px]", size: "w-[110px] 2xl:w-[140px]", rot: "rotate-[5deg]", ratio: "aspect-[3/4]" },
];

const VALUES = [
  { title: "Eficiência", bg: "bg-cm-green", text: "Otimizamos os processos do cliente para reduzir custo e ganhar tempo em cada etapa." },
  { title: "Segurança", bg: "bg-cm-green-dark", text: "Garantimos a integridade dos dados e a rastreabilidade da identificação do começo ao fim." },
  { title: "Inovação", bg: "bg-cm-dark", text: "Evoluímos as soluções continuamente, acompanhando a tecnologia e a necessidade de cada operação." },
];

function Cta({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="mt-6 inline-flex items-center gap-2">
      <span className="rounded-full bg-cm-green px-5 py-2.5 text-[14px] font-semibold text-cm-dark">{children}</span>
      <span className="flex size-10 items-center justify-center rounded-full bg-cm-dark text-white">
        <ArrowUpRight size={16} />
      </span>
    </a>
  );
}

export function About() {
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <div className="cm-container flex flex-col gap-14 lg:gap-20">
        {/* Bloco 1: texto à esquerda, imagem à direita */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px]">
              <span className="text-cm-green-dark">Quem somos.</span> Uma história que identifica.
            </h2>
            <p className="mt-4 text-[16px] leading-[25px] text-cm-dark">
              A Camasso nasceu em 2006 para resolver um problema que não admite erro: identificar com segurança pessoas, produtos e processos.
            </p>
            <p className="mt-3 text-[15px] leading-[24px] text-cm-text">
              Hoje desenvolvemos e produzimos pulseiras e etiquetas em fábrica própria, em Barueri (SP), e unimos equipamento, insumo e suporte em uma única solução para todo o Brasil.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-cm-dark/10 pt-6">
              {STATS.map((s) => (
                <div key={s.big}>
                  <span className="mb-2 block h-[2px] w-5 bg-cm-green" />
                  <p className="text-[20px] font-semibold text-cm-dark">{s.big}</p>
                  <p className="mt-1 text-[13px] leading-[18px] text-cm-text">{s.small}</p>
                </div>
              ))}
            </div>
            <Cta href="#historia">Ver nossa história</Cta>
          </div>
          <div data-reveal style={{ ["--d" as string]: "150ms" }} className="relative aspect-video overflow-hidden rounded-[18px] bg-cm-dark">
            <iframe
              src="https://www.youtube-nocookie.com/embed/dSWs_wKD3kk?rel=0"
              title="Vídeo institucional da Camasso"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Valores e números: vêm depois da linha do tempo na home. */
export function AboutValues() {
  return (
    <section id="valores" className="cm-section bg-cm-muted">
      <div className="cm-container flex flex-col gap-14 lg:gap-20">
        {/* Nossos valores */}
        <div className="relative xl:min-h-[420px]">
          {PHOTOS.map((f, i) => (
            <div key={f.src} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }} className={`absolute hidden xl:block ${f.pos} ${f.size}`}>
              <img src={`/img/valores/${f.src}.webp`} alt={f.alt} loading="lazy" className={`${f.ratio} ${f.rot} w-full rounded-[16px] object-cover shadow-[0_12px_32px_rgba(6,31,30,0.18)]`} />
            </div>
          ))}
          <h2 data-reveal className="text-center text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px]">
            <span className="text-cm-green-dark">Nossos valores.</span>
          </h2>
          <ul className="mx-auto mt-6 grid max-w-[1000px] xl:max-w-[700px] 2xl:max-w-[1000px] gap-3 sm:grid-cols-3 lg:mt-8 lg:gap-5">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                data-reveal="card"
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className={`flex flex-col items-center rounded-[22px] px-6 py-8 text-center text-white ${v.bg}`}
              >
                <h3 className="text-[22px] font-bold uppercase tracking-[0.01em]">{v.title}</h3>
                <p className="mt-4 text-[15px] leading-[22px] text-white/90">{v.text}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mx-auto mt-6 max-w-[520px] text-pretty text-center text-[15px] leading-[23px] text-cm-text lg:mt-8 lg:text-[16px] lg:leading-[25px]">
            Eficiência, segurança e inovação no dia a dia de um time que cuida de cada entrega, da produção ao pós-venda.
          </p>
          <ul className="mx-auto mt-6 grid max-w-[1000px] grid-cols-3 gap-3 xl:hidden">
            {PHOTOS.map((f) => (
              <li key={f.src} data-reveal="card" className="aspect-square overflow-hidden rounded-[14px]">
                <img src={`/img/valores/${f.src}.webp`} alt={f.alt} loading="lazy" className="size-full object-cover" />
              </li>
            ))}
          </ul>
        </div>

        {/* Números */}
        <div>
          <h2 data-reveal className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px]">
            <span className="text-cm-green-dark">Nossos números.</span>
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {NUMBERS.map((n, i) => (
              <li
                key={n.small}
                data-reveal="card"
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className={`flex min-h-[110px] flex-col justify-between rounded-[14px] p-5 lg:min-h-[130px] ${n.dark ? "bg-cm-dark text-white" : "bg-cm-green text-cm-dark"}`}
              >
                <span className="text-[30px] font-semibold leading-none tracking-[-0.02em] lg:text-[38px]">{n.big}</span>
                <span className="text-[13px] leading-[18px] opacity-80">{n.small}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
