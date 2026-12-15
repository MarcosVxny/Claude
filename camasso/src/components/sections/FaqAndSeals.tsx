import { Plus } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { CERTS, FAQ, wa } from "./data";

export function FaqAndSeals() {
  const seals = [...CERTS, ...CERTS, ...CERTS, ...CERTS];
  return (
    <>
      <section id="faq" className="cm-section bg-white">
        <div className="cm-container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <p className="cm-eyebrow">FAQ</p>
            <h2 className="cm-h2">Dúvidas comuns</h2>
            <p className="cm-lead mt-5 max-w-[420px]">Não achou o que procurava? Nosso time responde pelo WhatsApp.</p>
            <a href={wa("Olá! Tenho uma dúvida sobre os produtos da Camasso.")} className="cm-btn cm-btn-primary mt-6">
              Tirar dúvida no WhatsApp
            </a>
            <div className="mt-8 aspect-[4/3] max-w-[420px] overflow-hidden rounded-[14px]">
              <ImagePlaceholder alt="Atendimento Camasso" label="Imagem: atendimento ao cliente" />
            </div>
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
      <section id="certificacoes" aria-label="Certificações" className="overflow-hidden bg-white pb-[70px] lg:pb-[100px]">
        <div className="flex w-max" style={{ animation: "cm-marquee 40s linear infinite" }}>
          {seals.map((c, i) => (
            <a key={i} href={c.pdf} download title={`${c.code}: baixar certificado`} className="flex w-[310px] shrink-0 flex-col items-center gap-2">
              <img src={c.img} alt={`Selo ${c.code}`} width={120} height={120} className="size-[120px] object-contain" />
              <span className="text-[13px] font-semibold tracking-[0.08em] text-cm-text">{c.code}</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
