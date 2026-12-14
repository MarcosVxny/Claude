import { ArrowRight } from "lucide-react";
import { HERO, TRUST, WA_DEFAULT } from "./data";
import { WhatsAppIcon } from "./social-icons";

export function Hero() {
  return (
    <>
      <section className="bg-[linear-gradient(135deg,#061f1e_0%,#0a3d34_100%)] text-white">
        <div className="cm-container grid items-center gap-10 py-[70px] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-[90px]">
          <div>
            <p className="cm-eyebrow cm-eyebrow--light">Identificação · Etiquetas · Impressão térmica</p>
            <h1 className="cm-h1 mb-6 max-w-[760px]">
              Nossas soluções em <span className="text-cm-green">identificação</span>
            </h1>
            <p className="mb-8 max-w-[560px] text-[18px] leading-[28px] text-white/85 xl:text-[20px] xl:leading-[30px]">{HERO.text}</p>
            <div className="flex flex-wrap gap-3">
              <a href={WA_DEFAULT} className="cm-btn cm-btn-primary !bg-cm-green !text-cm-footer">
                <WhatsAppIcon size={18} />
                Falar no WhatsApp
              </a>
              <a href="#produtos" className="cm-btn cm-btn-ghost">
                Ver produtos
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[14px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <img src={HERO.image} alt="Atendimento com tecnologia de identificação Camasso" className="aspect-[16/10] h-auto w-full object-cover" />
          </div>
        </div>
      </section>
      <section aria-label="Números da Camasso" className="border-b border-black/[0.06] bg-white">
        <div className="cm-container grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST.map((t) => (
            <div key={t.big} className="lg:border-l lg:border-black/10 lg:pl-6 first:lg:border-l-0 first:lg:pl-0">
              <div className="text-[20px] font-semibold tracking-[-0.02em] text-cm-dark xl:text-[22px]">{t.big}</div>
              <div className="mt-1 text-[14px] text-cm-text">{t.small}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
