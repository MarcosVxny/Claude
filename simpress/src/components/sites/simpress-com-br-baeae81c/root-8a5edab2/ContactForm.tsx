"use client";

import { S } from "./data";

function Field({ label, hint, type = "text", className = "" }: { label: string; hint?: string; type?: string; className?: string }) {
  return (
    <div className={className}>
      <label className="sp-label">{label}</label>
      {hint && <strong className="block h-6 text-[12.8px] font-bold leading-[19.2px] text-sp-navy">{hint}</strong>}
      <input type={type} className="sp-field" />
    </div>
  );
}

export function ContactForm() {
  return (
    <section id="formulario" className="bg-sp-muted">
      <div
        className="bg-no-repeat py-[70px]"
        style={{
          backgroundImage: `url(${S}/simpress-conte-conosco-para-simplificar-o-seu-negocio-1.svg)`,
          backgroundSize: "550px auto",
          backgroundPosition: "-110px 100%",
        }}
      >
        <div className="grid gap-10 px-5 xl:grid-cols-2 xl:px-10">
          <div className="xl:pr-10">
            <h2 className="mb-5 text-[34px] font-semibold leading-[44.2px] text-sp-navy">
              Conheça nossas soluções em outsourcing de equipamentos de TI e fale com nossos especialistas
            </h2>
            <div className="mt-5 text-[20px] leading-[30px] text-sp-indigo">
              Queremos te ajudar a solucionar os desafios na gestão de
              <br className="hidden xl:block" /> equipamentos de TI e tornar o seu dia a dia ainda mais simples.
              <br className="hidden xl:block" /> Vamos conversar?
            </div>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="max-w-[653px] rounded-[60px_0_60px_60px] bg-white p-10"
          >
            <div className="grid gap-x-[15px] gap-y-[18px] sm:grid-cols-2">
              <Field label="Seu nome *" />
              <Field label="Sobrenome *" />
              <Field label="Nos informe sua empresa *" />
              <Field label="Qual o CNPJ da sua empresa? *" />
              <Field label="Seu melhor número para contato: *" hint="Fixo ou Celular" type="tel" />
              <Field label="E-mail: *" hint="seu email corporativo" type="email" />
              <div className="sm:col-span-2">
                <label className="sp-label">Sobre qual pilar de negócio deseja falar? *</label>
                <select
                  defaultValue=""
                  className="sp-field appearance-none bg-[url('data:image/svg+xml;utf8,<svg%20width=%2224%22%20height=%2216%22%20viewBox=%220%200%2024%2016%22%20xmlns=%22http://www.w3.org/2000/svg%22><polygon%20fill=%22%23555371%22%20points=%2212%201%209%206%2015%206%22/><polygon%20fill=%22%23555371%22%20points=%2212%2013%209%208%2015%208%22/></svg>')] bg-[length:24px_16px] bg-[position:right_10px_center] bg-no-repeat pl-[15px] pr-5"
                >
                  <option value="" disabled>
                    Selecione a opção que melhor atende as necessidades da sua empresa
                  </option>
                  <option>Impressoras e Multifuncionais</option>
                  <option>Notebooks e Desktops</option>
                  <option>Smartphones e Tablets</option>
                  <option>Impressoras Térmicas e Coletores</option>
                  <option>Videoconferência</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="sp-label">Fale mais um pouco sobre como podemos ajudar sua empresa</label>
                <textarea className="sp-field !mb-[35px] !h-[120px] !rounded-[8px_0_8px_8px]" />
              </div>
            </div>
            <label className="flex min-h-12 items-start gap-2 text-[16px] leading-6 text-sp-text">
              <input type="checkbox" className="mt-[5px]" />
              Eu concordo em receber conteúdo educacional e promocional relacionado com os produtos e serviços da Simpress.
            </label>
            <p className="text-[16px] leading-6 text-sp-text">
              Estamos comprometidos a proteger e respeitar sua privacidade. Por isso, utilizaremos seus dados apenas para enviar
              comunicações de marketing. Você pode revogar o seu consentimento a qualquer momento. Para mais informações, consulte nossa{" "}
              <a href="https://simpress.com.br/politica-de-privacidade/" className="text-[#0c61d7] underline">
                Política de Privacidade.
              </a>
            </p>
            <button type="submit" className="sp-btn sp-grad mt-[35px] px-[30px] text-white">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
