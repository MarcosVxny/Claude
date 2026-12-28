import { WA_DEFAULT } from "@/components/sections/data";

/** Fechamento das páginas internas: chamada para falar com a Camasso. */
export function CtaBand({ title = "Vamos conversar sobre a sua operação?", text = "Conte o que você precisa e a gente indica o equipamento, o insumo e o modelo de contratação ideais.", href = WA_DEFAULT }: { title?: string; text?: string; href?: string }) {
  return (
    <section className="py-[clamp(48px,6vw,96px)]">
      <div className="cm-container">
        <div data-reveal className="cm-page-hero relative isolate overflow-hidden rounded-[28px] bg-[#012a27] px-8 py-12 text-center text-white lg:px-16 lg:py-16">
          <div aria-hidden className="cm-page-hero-bg absolute inset-0 -z-10" />
          <h2 className="mx-auto max-w-[760px] text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[38px] lg:text-[44px]">{title}</h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-[26px] text-white/85">{text}</p>
          <a href={href} className="cm-btn mt-8 !bg-cm-green !text-cm-footer">
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
