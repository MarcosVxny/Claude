import { ArrowRight } from "lucide-react";
import { HERO, WA_DEFAULT } from "./data";
import { WhatsAppIcon } from "./social-icons";

export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[560px] items-center bg-cover bg-center py-[70px] text-white xl:min-h-[calc(100vh-112px)] xl:py-0"
      style={{ backgroundImage: `url(${HERO.bg})` }}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,31,30,0.95)_0%,rgba(6,31,30,0.72)_50%,rgba(6,31,30,0.45)_100%)]"
      />
      <div className="cm-container w-full">
        <div className="grid items-center gap-10 xl:grid-cols-2 xl:gap-16">
          <div className="max-w-[653px]">
            <h1 className="cm-h1 mb-[30px]">
              Nossas soluções em <span className="text-cm-green">identificação</span>
            </h1>
            <p className="mb-8 max-w-[540px] text-[18px] leading-[28px] text-white/90 xl:text-[20px] xl:leading-[30px]">{HERO.text}</p>
            <div className="flex flex-wrap gap-3">
              <a href={WA_DEFAULT} className="cm-btn !bg-cm-green !text-cm-footer">
                <WhatsAppIcon size={18} />
                Falar no WhatsApp
              </a>
              <a href="#solucoes" className="cm-btn cm-btn-ghost">
                Conheça as soluções
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[14px] shadow-[0_24px_60px_rgba(0,0,0,0.4)] xl:ml-auto xl:w-full xl:max-w-[653px]">
            <img src={HERO.image} alt="Atendimento com tecnologia de identificação Camasso" className="aspect-[16/10] h-auto w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
