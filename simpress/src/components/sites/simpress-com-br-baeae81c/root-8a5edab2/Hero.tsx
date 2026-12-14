import { S } from "./data";

export function Hero() {
  return (
    <section
      className="flex items-center bg-cover bg-[position:left_center] bg-no-repeat py-12 min-h-[560px] xl:min-h-[calc(100vh-131px)] xl:py-0"
      style={{ backgroundImage: `url(${S}/banner_site_v2-aa5480ed.webp)` }}
    >
      <div className="w-full px-5 xl:px-10">
        <div className="grid items-center xl:grid-cols-2 xl:gap-10">
          <div className="max-w-[653px] xl:px-[26px]">
            <h1 className="mb-5 text-[32px] font-semibold leading-[1.2] text-white xl:text-[44px] xl:leading-[52.8px]">
              Há 25 anos, líder em outsourcing de equipamentos de TI
            </h1>
            <p className="my-5 text-[18px] leading-[30px] text-white xl:text-[20px]">
              Quem tem a estrutura certa, navega com mais tranquilidade. A Simpress é o parceiro de outsourcing de equipamentos
              ideal para a sua operação.
            </p>
            <a
              href="#formulario"
              className="sp-btn mt-5 bg-white px-[30px] text-sp-indigo"
            >
              Conte com nossas soluções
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
