import { Download, Plus } from "lucide-react";
import { CERTS, FAQ, wa } from "./data";

export function CertsAndFaq() {
  return (
    <>
      <section id="certificacoes" className="cm-section bg-white">
        <div className="cm-container">
          <div className="mb-10 lg:mb-14">
            <p className="cm-eyebrow">Certificações</p>
            <h2 className="cm-h2 max-w-[760px]">Compromisso com a excelência</h2>
            <p className="cm-lead mt-5 max-w-[560px]">
              Nossas operações seguem os mais rigorosos padrões internacionais de qualidade e sustentabilidade.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {CERTS.map((c) => (
              <div key={c.code} className="cm-card flex items-center gap-6 p-6">
                <img src={c.img} alt={`Selo ${c.code}`} loading="lazy" className="size-[88px] shrink-0 object-contain" />
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-cm-text">{c.label}</div>
                  <div className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-cm-dark">{c.code}</div>
                  <a href={c.pdf} className="cm-link mt-3 !text-[14px]" download>
                    <Download size={14} />
                    Baixar PDF
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="cm-section bg-cm-muted">
        <div className="cm-container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p className="cm-eyebrow">FAQ</p>
            <h2 className="cm-h2">Dúvidas comuns</h2>
            <p className="cm-lead mt-5 max-w-[420px]">Não achou o que procurava? Nosso time responde pelo WhatsApp.</p>
            <a href={wa("Olá! Tenho uma dúvida sobre os produtos da Camasso.")} className="cm-btn cm-btn-primary mt-6">
              Tirar dúvida no WhatsApp
            </a>
          </div>
          <div className="divide-y divide-black/10 rounded-[14px] border border-black/[0.08] bg-white">
            {FAQ.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium text-cm-dark [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus size={20} className="shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-[640px] text-[15px] leading-[23px] text-cm-text">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
