import { ArrowRightIcon } from "../shared/icons";
import { S } from "./data";

export function Hero() {
  return (
    <section
      className="flex items-center bg-cover bg-[position:left_center] bg-no-repeat py-[70px] min-h-[560px] xl:min-h-[calc(100vh-112px)] xl:py-0"
      style={{ backgroundImage: `url(${S}/banner_site_v2-aa5480ed.webp)` }}
    >
      <div className="sp-container">
        <div className="grid items-center xl:grid-cols-2 xl:gap-10">
          <div className="max-w-[653px]">
            <h1 className="sp-h1 mb-[30px] text-white">
              Há 25 anos, líder em outsourcing de equipamentos de TI
            </h1>
            <p className="mb-8 max-w-[540px] text-[18px] leading-[28px] tracking-[-0.3px] text-white/90 xl:text-[20px] xl:leading-[30px]">
              Quem tem a estrutura certa, navega com mais tranquilidade. A Simpress é o parceiro de outsourcing de equipamentos
              ideal para a sua operação.
            </p>
            <a
              href="#formulario"
              className="sp-btn sp-grad gap-3 px-[30px] py-[17px]"
            >
              Conte com nossas soluções
              <ArrowRightIcon />
            </a>
          </div>
          <div className="mt-10 xl:mt-0 xl:translate-x-[10px] xl:translate-y-[100px]">
            <img
              src={`${S}/Confianca-pra-avancar-655b2928.webp`}
              alt="Simpress | Confiança pra avançar"
              className="h-auto w-full max-w-[653px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
