"use client";

import { S } from "./data";

function Field({ label, hint, type = "text", className = "" }: { label: string; hint?: string; type?: string; className?: string }) {
  return (
    <div className={className}>
      <label className="sp-label">{label}</label>
      {hint && <strong className="block h-6 text-[12.8px] font-medium leading-[19.2px] text-sp-text">{hint}</strong>}
      <input type={type} className="sp-field" />
    </div>
  );
}

export function ContactForm() {
  return (
    <section id="formulario" className="bg-sp-muted">
      <div
        className="sp-section bg-no-repeat"
        style={{
          backgroundImage: `url(${S}/simpress-conte-conosco-para-simplificar-o-seu-negocio-1.svg)`,
          backgroundSize: "550px auto",
          backgroundPosition: "-110px 100%",
        }}
      >
        <div className="sp-container grid gap-10 xl:grid-cols-2">
          <div className="xl:pr-10">
            <h2 className="sp-h2 mb-6 !text-[clamp(30px,22px+1.4vw,44px)] !leading-[1.05]">
              Conheça nossas soluções em outsourcing de equipamentos de TI e fale com nossos especialistas
            </h2>
            <div className="mt-5 max-w-[520px] text-[18px] leading-[27px] tracking-[-0.2px] text-sp-text">
              Queremos te ajudar a solucionar os desafios na gestão de
              <br className="hidden xl:block" /> equipamentos de TI e tornar o seu dia a dia ainda mais simples.
              <br className="hidden xl:block" /> Vamos conversar?
            </div>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full max-w-[653px] rounded-[14px] border border-black/[0.08] bg-white p-8 shadow-[0_2px_10px_rgba(6,30,51,0.05)] xl:justify-self-end xl:p-10"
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
                  className="sp-field appearance-none bg-[url('data:image/svg+xml;utf8,<svg%20width=%2224%22%20height=%2216%22%20viewBox=%220%200%2024%2016%22%20xmlns=%22http://www.w3.org/2000/svg%22><polygon%20fill=%22%230a2c4a%22%20points=%2212%201%209%206%2015%206%22/><polygon%20fill=%22%230a2c4a%22%20points=%2212%2013%209%208%2015%208%22/></svg>')] bg-[length:24px_16px] bg-[position:right_10px_center] bg-no-repeat pl-[15px] pr-10"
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
                <textarea className="sp-field !mb-[35px] !h-[120px] !rounded-[12px]" />
              </div>
            </div>
            <label className="flex min-h-12 items-start gap-2 text-[15px] leading-[22px] text-sp-text">
              <input type="checkbox" className="mt-[4px] accent-[#0a2c4a]" />
              Eu concordo em receber conteúdo educacional e promocional relacionado com os produtos e serviços da Simpress.
            </label>
            <p className="text-[15px] leading-[22px] text-sp-text">
              Estamos comprometidos a proteger e respeitar sua privacidade. Por isso, utilizaremos seus dados apenas para enviar
              comunicações de marketing. Você pode revogar o seu consentimento a qualquer momento. Para mais informações, consulte nossa{" "}
              <a href="https://simpress.com.br/politica-de-privacidade/" className="font-medium text-sp-dark underline decoration-sp-green decoration-2 underline-offset-4">
                Política de Privacidade.
              </a>
            </p>
            <button type="submit" className="sp-btn sp-grad mt-[35px] px-[30px] py-[17px]">
              Enviar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
