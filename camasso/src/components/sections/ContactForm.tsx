"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { COMPANY, LINKS, wa } from "./data";
import { CRM_ENDPOINT, INTEREST_GROUPS, RECAPTCHA_SITE_KEY, whatsappMessage, type Lead } from "@/lib/leads";

declare global {
  interface Window {
    grecaptcha?: { ready: (cb: () => void) => void; execute: (key: string, opts: { action: string }) => Promise<string> };
  }
}

/** Campo com linha embaixo (estilo do modelo aprovado) e asterisco verde nos obrigatórios. */
function Line({ name, label, type = "text", required = false, value, onChange, autoComplete }: { name: keyof Lead; label: string; type?: string; required?: boolean; value: string; onChange: (k: keyof Lead, v: string) => void; autoComplete?: string }) {
  return (
    <label className="group relative block">
      <span className="sr-only">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={label}
        className="block h-[58px] w-full border-0 border-b border-black/15 bg-transparent pr-7 text-[17px] text-cm-dark outline-none transition-colors placeholder:text-[#9aa5a3] focus:border-cm-green"
      />
      {required && <span aria-hidden className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[20px] font-semibold text-cm-green">*</span>}
    </label>
  );
}

const EMPTY: Lead = { nome: "", sobrenome: "", empresa: "", localizacao: "", email: "", telefone: "", tipo: "", interesses: [], mensagem: "" };

export function ContactForm({ heading, intro, origem = "site-home", defaultTipo = "" }: { heading?: string; intro?: string; origem?: string; defaultTipo?: string } = {}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [lead, setLead] = useState<Lead>({ ...EMPTY, tipo: defaultTipo });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const token = useRef("");
  const set = (k: keyof Lead, v: string) => setLead((l) => ({ ...l, [k]: v }));

  // reCAPTCHA v3 (só com chave configurada): carrega o script e mantém um token recente para o envio.
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || step !== 2) return;
    const refresh = () => window.grecaptcha?.ready(() => window.grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action: "contato" }).then((t) => (token.current = t)));
    if (!document.getElementById("cm-recaptcha")) {
      const s = document.createElement("script");
      s.id = "cm-recaptcha";
      s.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      s.onload = refresh;
      document.head.appendChild(s);
    } else refresh();
    const t = setInterval(refresh, 90_000);
    return () => clearInterval(t);
  }, [step]);

  const group = INTEREST_GROUPS.find((g) => g.id === lead.tipo);

  function next(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStep(2);
  }

  function toggle(id: string) {
    setLead((l) => ({ ...l, interesses: l.interesses.includes(id) ? l.interesses.filter((x) => x !== id) : [...l.interesses, id] }));
    setError("");
  }

  // Dois disparos no mesmo clique: dados para o CRM (quando configurado) e WhatsApp com a mensagem moldada pelo interesse.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!lead.tipo || lead.interesses.length === 0) {
      setError("Escolha o que você procura e ao menos um item.");
      return;
    }
    const msg = whatsappMessage(lead);
    window.open(wa(msg), "_blank", "noopener");
    if (CRM_ENDPOINT) {
      const body = JSON.stringify({ ...lead, origem, mensagemWhatsapp: msg, recaptchaToken: token.current, enviadoEm: new Date().toISOString() });
      const ok = navigator.sendBeacon?.(CRM_ENDPOINT, new Blob([body], { type: "application/json" }));
      if (!ok) fetch(CRM_ENDPOINT, { method: "POST", body, headers: { "Content-Type": "application/json" }, keepalive: true, mode: "no-cors" }).catch(() => {});
    }
    setSent(true);
  }

  const link = "font-medium text-cm-green-dark underline decoration-cm-green/50 underline-offset-4 hover:decoration-cm-green";

  return (
    <section id="contato" className="scroll-mt-20 py-[clamp(56px,7vw,110px)]">
      <div className="cm-container">
        <div data-reveal className="rounded-[26px] border border-black/10 bg-white/50 p-2.5 sm:p-3.5">
          <div className="rounded-[18px] bg-white px-5 py-12 shadow-[0_2px_14px_rgba(6,31,30,0.05)] sm:px-10 lg:py-16">
            <h2 className="mx-auto max-w-[900px] text-balance text-center text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark/55 sm:text-[38px] lg:text-[45px]">
              {heading ? (
                <span className="text-cm-dark">{heading}</span>
              ) : (
                <>
                  <span className="text-cm-green-dark">Solicite</span> uma reunião
                </>
              )}
            </h2>
            <p className="mx-auto mt-3 max-w-[560px] text-pretty text-center text-[17px] leading-[26px] text-cm-text">{intro ?? "Conte quem você é e o que procura. Nosso time responde pelo WhatsApp em horário comercial."}</p>
            {/* etapas */}
            <div role="img" className="mt-7 flex justify-center gap-1.5" aria-label={`Etapa ${step} de 2`}>
              {[1, 2].map((n) => (
                <span key={n} className={`h-[4px] w-14 rounded-full transition-colors ${n <= step ? "bg-cm-green" : "bg-black/10"}`} />
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-[800px]">
              {step === 1 ? (
                <form onSubmit={next}>
                  <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    <Line name="nome" label="Nome" required value={lead.nome} onChange={set} autoComplete="given-name" />
                    <Line name="sobrenome" label="Sobrenome" required value={lead.sobrenome} onChange={set} autoComplete="family-name" />
                    <Line name="empresa" label="Empresa / organização" required value={lead.empresa} onChange={set} autoComplete="organization" />
                    <Line name="localizacao" label="Cidade / estado" required value={lead.localizacao} onChange={set} autoComplete="address-level2" />
                    <Line name="email" label="E-mail" type="email" required value={lead.email} onChange={set} autoComplete="email" />
                    <Line name="telefone" label="Telefone / WhatsApp" type="tel" required value={lead.telefone} onChange={set} autoComplete="tel" />
                  </div>
                  <p className="mt-8 text-center text-[14px] leading-[21px] text-cm-text">
                    Ao continuar, você concorda com a nossa{" "}
                    <a href={LINKS.privacidade} className={link}>Política de Privacidade</a> e os{" "}
                    <a href={LINKS.termos} className={link}>Termos de Uso</a>.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <button type="submit" className="cm-btn cm-btn-primary">
                      Continuar <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={submit}>
                  <p className="text-center text-[15px] font-medium text-cm-dark">O que você procura?</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {INTEREST_GROUPS.map((g) => {
                      const on = lead.tipo === g.id;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setLead((l) => ({ ...l, tipo: g.id, interesses: l.tipo === g.id ? l.interesses : [] }))}
                          className={`rounded-[16px] border px-5 py-4 text-left transition-colors ${on ? "border-cm-green bg-cm-green/[0.06]" : "border-black/10 hover:border-black/25"}`}
                        >
                          <span className="flex items-center justify-between gap-3 text-[17px] font-semibold text-cm-dark">
                            {g.label}
                            <span className={`flex size-5 items-center justify-center rounded-full border ${on ? "border-cm-green bg-cm-green text-white" : "border-black/20"}`}>{on && <Check size={13} strokeWidth={3} />}</span>
                          </span>
                          <span className="mt-1 block text-[14px] text-cm-text">{g.hint}</span>
                        </button>
                      );
                    })}
                  </div>
                  {group && (
                    <>
                      <p className="mt-7 text-center text-[15px] font-medium text-cm-dark">Quais itens? <span className="font-normal text-cm-text">(pode escolher mais de um)</span></p>
                      <div className="mt-4 flex flex-wrap justify-center gap-2">
                        {group.items.map((i) => {
                          const on = lead.interesses.includes(i.id);
                          return (
                            <button key={i.id} type="button" aria-pressed={on} onClick={() => toggle(i.id)} className={`rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${on ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-black/15 text-cm-dark hover:border-black/35"}`}>
                              {i.label}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                  <label className="mt-6 block">
                    <span className="sr-only">Mensagem (opcional)</span>
                    <textarea value={lead.mensagem} onChange={(e) => set("mensagem", e.target.value)} placeholder="Quer contar mais? (opcional)" rows={2} className="block w-full resize-none border-0 border-b border-black/15 bg-transparent py-3 text-[17px] text-cm-dark outline-none placeholder:text-[#9aa5a3] focus:border-cm-green" />
                  </label>
                  {error && <p role="alert" className="mt-4 text-center text-[14px] font-medium text-[#b42318]">{error}</p>}
                  <p className="mt-7 text-center text-[14px] leading-[21px] text-cm-text">
                    {RECAPTCHA_SITE_KEY ? (
                      <>
                        Este site é protegido pelo reCAPTCHA e se aplicam a{" "}
                        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Política de Privacidade</a> e os{" "}
                        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className={link}>Termos de Serviço</a> do Google. Veja também a nossa{" "}
                        <a href={LINKS.privacidade} className={link}>Política de Privacidade</a>.
                      </>
                    ) : (
                      <>
                        Seus dados são usados apenas para responder ao seu contato, conforme a nossa{" "}
                        <a href={LINKS.privacidade} className={link}>Política de Privacidade</a> e os{" "}
                        <a href={LINKS.termos} className={link}>Termos de Uso</a>.
                      </>
                    )}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button type="button" onClick={() => setStep(1)} className="cm-btn cm-btn-outline">
                      <ArrowLeft size={18} /> Voltar
                    </button>
                    <button type="submit" className="cm-btn cm-btn-primary">
                      Solicitar reunião <ArrowRight size={18} />
                    </button>
                  </div>
                  {sent && (
                    <p role="status" className="mt-6 rounded-[12px] bg-cm-muted p-4 text-center text-[15px] text-cm-dark">
                      Abrimos o WhatsApp com a sua mensagem pronta. É só tocar em enviar: nosso time responde em horário comercial ({COMPANY.hours.toLowerCase()}).
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      {RECAPTCHA_SITE_KEY && <style>{`.grecaptcha-badge{visibility:hidden}`}</style>}
    </section>
  );
}
