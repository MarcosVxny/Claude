import { ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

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
  { title: "Eficiência", bg: "bg-[#12907d]", text: "Otimizamos os processos do cliente para reduzir custo e ganhar tempo em cada etapa." },
  { title: "Segurança", bg: "bg-[#0b7567]", text: "Garantimos a integridade dos dados e a rastreabilidade da identificação do começo ao fim." },
  { title: "Inovação", bg: "bg-[#065a50]", text: "Evoluímos as soluções continuamente, acompanhando a tecnologia e a necessidade de cada operação." },
];

function Cta({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="mt-6 inline-flex items-center gap-2">
      <span className="rounded-full bg-cm-green px-5 py-2.5 text-[14px] font-semibold text-cm-dark">{children}</span>
      <span className="flex size-10 items-center justify-center rounded-full bg-white text-cm-dark">
        <ArrowUpRight size={16} />
      </span>
    </a>
  );
}

export function About() {
  return (
    <section id="sobre" className="cm-section">
      <SectionTitle
        center
        lead="Quem somos."
        rest="Uma história que identifica."
        description="A Camasso nasceu em 2006 para resolver um problema que não admite erro: identificar com segurança pessoas, produtos e processos."
      />
      <div className="cm-container flex flex-col items-center">
        <div data-reveal className="relative aspect-video w-full max-w-[900px] overflow-hidden rounded-[22px] bg-cm-dark shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <iframe
            src="https://www.youtube-nocookie.com/embed/dSWs_wKD3kk?rel=0"
            title="Vídeo institucional da Camasso"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        </div>
        <p data-reveal className="mx-auto mt-8 max-w-[760px] text-pretty text-center text-[17px] leading-[26px] text-white/85 lg:text-[19px] lg:leading-[29px]">
          Hoje desenvolvemos e produzimos pulseiras e etiquetas em fábrica própria, em Barueri (SP), e unimos equipamento, insumo e suporte em uma única solução para todo o Brasil.
        </p>
        <div data-reveal className="mt-8 grid w-full max-w-[900px] grid-cols-1 gap-3 text-center sm:grid-cols-3 lg:gap-4">
          {STATS.map((s) => (
            <div key={s.big} className="rounded-[18px] bg-cm-green px-4 py-5 text-cm-footer">
              <p className="text-[26px] font-semibold leading-none lg:text-[32px]">{s.big}</p>
              <p className="mt-2 text-[14px] leading-[19px] text-cm-footer/85 lg:text-[15px]">{s.small}</p>
            </div>
          ))}
        </div>
        <div data-reveal>
          <Cta href="#historia">Ver nossa história</Cta>
        </div>
      </div>
    </section>
  );
}

/** Valores e números: vêm depois da linha do tempo na home. */
export function AboutValues() {
  return (
    <section id="valores" className="cm-section relative">
      {/* Sede da Camasso ao fundo (imagem já sem fundo e com blur): inteira, subindo um pouco sobre a seção de cima */}
      <img aria-hidden src="/img/valores/fundo-fachada.webp" alt="" loading="lazy" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[165%] w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_28%)]" />
      <div className="cm-container relative flex flex-col gap-14 lg:gap-20">
        {/* Nossos valores */}
        <div className="relative xl:min-h-[420px]">
          {PHOTOS.map((f, i) => (
            <div key={f.src} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }} className={`absolute hidden xl:block ${f.pos} ${f.size}`}>
              <img src={`/img/valores/${f.src}.webp`} alt={f.alt} loading="lazy" className={`${f.ratio} ${f.rot} w-full rounded-[16px] object-cover shadow-[0_12px_32px_rgba(6,31,30,0.18)]`} />
            </div>
          ))}
          <h2 data-reveal className="text-center text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white/70 sm:text-[44px] lg:text-[56px]">
            <span className="text-white">Nossos valores.</span>
          </h2>
          <ul className="mx-auto mt-8 grid max-w-[1100px] xl:max-w-[860px] 2xl:max-w-[1050px] gap-3 sm:grid-cols-3 lg:mt-8 lg:gap-5">
            {VALUES.map((v, i) => (
              <li
                key={v.title}
                data-reveal="card"
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className={`flex flex-col items-center rounded-[28px] px-8 py-14 text-center text-white lg:min-h-[360px] lg:justify-start lg:pt-20 ${v.bg}`}
              >
                <span aria-hidden className="mb-5 block h-[3px] w-10 rounded-full bg-[#2bd47f]" />
                <h3 className="text-[28px] font-bold uppercase tracking-[0.01em]">{v.title}</h3>
                <p className="mt-5 text-[17px] leading-[26px] text-white/90">{v.text}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mx-auto mt-6 max-w-[560px] text-pretty text-center text-[17px] leading-[26px] text-white/85 lg:mt-8 lg:text-[19px] lg:leading-[29px]">
            Eficiência, segurança e inovação no dia a dia de um time que cuida de cada entrega, da produção ao pós-venda.
          </p>
          <ul className="mx-auto mt-8 grid max-w-[1000px] grid-cols-3 gap-3 xl:hidden">
            {PHOTOS.map((f) => (
              <li key={f.src} data-reveal="card" className="aspect-square overflow-hidden rounded-[14px]">
                <img src={`/img/valores/${f.src}.webp`} alt={f.alt} loading="lazy" className="size-full object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
