"use client";

import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { COMPANY, INTERESTS, LINKS, MODELS, wa } from "./data";

function Field({ label, name, type = "text", required = false, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="cm-label">
        {label}
        {required && " *"}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} className="cm-field" />
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  // Sem backend: ao enviar, abre o WhatsApp da Camasso com a mensagem já montada.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) ?? "").trim();
    const lines = [
      "Olá! Gostaria de um orçamento.",
      `Nome: ${g("nome")}`,
      g("empresa") && `Empresa: ${g("empresa")}`,
      g("cnpj") && `CNPJ: ${g("cnpj")}`,
      `Telefone: ${g("telefone")}`,
      g("email") && `E-mail: ${g("email")}`,
      `Interesse: ${g("interesse")}`,
      g("modelo") && `Modelo: ${g("modelo")}`,
      g("mensagem") && `Mensagem: ${g("mensagem")}`,
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  return (
    <section id="contato" className="cm-section bg-cm-muted">
      <div className="cm-container grid gap-10 xl:grid-cols-2 xl:gap-20">
        <div>
          <p className="cm-eyebrow">Contato</p>
          <h2 className="cm-h2 mb-6">Fale com os nossos especialistas</h2>
          <p className="cm-lead max-w-[520px]">
            Conte o que você precisa e receba um orçamento personalizado. Atendemos compra, locação e comodato de equipamentos, em todo o Brasil.
          </p>
          <ul className="mt-8 space-y-4 text-[16px] text-cm-dark">
            <li className="flex items-start gap-3">
              <Clock size={20} className="mt-[2px] shrink-0 text-cm-green-dark" />
              <span>{COMPANY.hours}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={20} className="mt-[2px] shrink-0 text-cm-green-dark" />
              <span>
                <a href={wa("Olá! Quero saber mais sobre as soluções da Camasso.")} className="font-medium underline decoration-cm-green decoration-2 underline-offset-4">
                  WhatsApp {COMPANY.whatsappLabel}
                </a>
                <br />
                <a href={`tel:${COMPANY.phoneHref}`}>{COMPANY.phone}</a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={20} className="mt-[2px] shrink-0 text-cm-green-dark" />
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={20} className="mt-[2px] shrink-0 text-cm-green-dark" />
              <span>{COMPANY.addressLines.join(", ")}</span>
            </li>
          </ul>
          <div className="mt-8 aspect-[16/9] max-w-[520px] overflow-hidden rounded-[14px]">
            <ImagePlaceholder alt="Equipe Camasso" label="Imagem: equipe / atendimento" />
          </div>
        </div>
        <form onSubmit={onSubmit} className="cm-card !bg-white w-full max-w-[653px] p-8 xl:justify-self-end xl:p-10">
          <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
            <Field label="Seu nome" name="nome" required />
            <Field label="Empresa" name="empresa" />
            <Field label="CNPJ" name="cnpj" />
            <Field label="WhatsApp / telefone" name="telefone" type="tel" required />
            <div className="sm:col-span-2">
              <Field label="E-mail" name="email" type="email" />
            </div>
            <div>
              <label htmlFor="interesse" className="cm-label">
                Produto de interesse *
              </label>
              <select id="interesse" name="interesse" required defaultValue="" className="cm-field">
                <option value="" disabled>
                  Selecione
                </option>
                {INTERESTS.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="modelo" className="cm-label">
                Compra ou locação?
              </label>
              <select id="modelo" name="modelo" defaultValue="" className="cm-field">
                <option value="">Selecione</option>
                {MODELS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="mensagem" className="cm-label">
                Como podemos ajudar?
              </label>
              <textarea id="mensagem" name="mensagem" className="cm-field !h-[110px] py-3" />
            </div>
          </div>
          <p className="mt-5 text-[14px] leading-[21px] text-cm-text">
            Usamos seus dados apenas para responder ao seu contato. Veja nossa{" "}
            <a href={LINKS.privacidade} className="font-medium text-cm-dark underline decoration-cm-green decoration-2 underline-offset-4">
              Política de Privacidade
            </a>
            .
          </p>
          <button type="submit" className="cm-btn cm-btn-primary mt-6">
            Enviar pelo WhatsApp
          </button>
          {sent && (
            <p role="status" className="mt-4 rounded-[12px] bg-cm-muted p-4 text-[15px] text-cm-dark">
              Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar e nosso time responde em horário comercial ({COMPANY.hours.toLowerCase()}).
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
