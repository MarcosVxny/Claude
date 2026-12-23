import { ArrowUpRight } from "lucide-react";
import { ABOUT } from "./data";

const NUMBERS = [
  { big: "2006", small: "ano de fundação", dark: true },
  { big: "+10 mil", small: "produtos por mês", dark: false },
  { big: "3", small: "certificações ISO", dark: false },
  { big: "Brasil", small: "atendimento nacional", dark: true },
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
              <span className="text-cm-green-dark">Quem somos.</span> Uma história em movimento.
            </h2>
            <p className="mt-4 text-[16px] leading-[25px] text-cm-dark">{ABOUT.text}</p>
            <p className="mt-3 text-[15px] leading-[24px] text-cm-text">
              Desde 2006 desenvolvemos e produzimos pulseiras, etiquetas e soluções de identificação, com fábrica própria em Barueri, SP.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-cm-dark/10 pt-6">
              {ABOUT.stats.map((s) => (
                <div key={s.big}>
                  <span className="mb-2 block h-[2px] w-5 bg-cm-green" />
                  <p className="text-[20px] font-semibold text-cm-dark">{s.big}</p>
                  <p className="mt-1 text-[13px] leading-[18px] text-cm-text">{s.small}</p>
                </div>
              ))}
            </div>
            <Cta href="#contato">Fale conosco</Cta>
          </div>
          <div data-reveal style={{ ["--d" as string]: "150ms" }} className="relative aspect-[16/10] overflow-hidden rounded-[18px]">
            <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>

        {/* Bloco 2: vídeo à esquerda, texto à direita */}
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="relative aspect-video overflow-hidden rounded-[18px] bg-cm-dark lg:order-1">
            <iframe
              src="https://www.youtube-nocookie.com/embed/dSWs_wKD3kk?rel=0"
              title="Vídeo institucional da Camasso"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
          <div data-reveal style={{ ["--d" as string]: "150ms" }} className="lg:order-2 lg:max-w-[460px]">
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px]">
              <span className="text-cm-green-dark">Nosso propósito.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[25px] text-cm-dark">
              Levar identificação com qualidade e agilidade para quem opera, produz e atende: da pulseira à impressora, do projeto à entrega.
            </p>
            <p className="mt-3 text-[15px] leading-[24px] text-cm-text">
              Investimos em tecnologia e processos certificados ISO 9001, 14001 e 45001 para entregar o mesmo padrão em cada pedido.
            </p>
            <Cta href="#contato">Fale conosco</Cta>
          </div>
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
