import { COMPANY, FOOTER_COLS, SOCIAL, WA_DEFAULT } from "./data";
import { SocialIcon } from "./social-icons";

const linkCls = "block text-[15px] leading-6 text-white/70 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-cm-footer text-white">
      <div className="cm-container pb-10 pt-[70px] lg:pt-[100px]">
        <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-[1.4fr_repeat(3,1fr)_1.3fr] xl:gap-12">
          <div>
            <img src="/img/brand/logo-camasso.png" alt="Camasso" className="h-[44px] w-auto brightness-0 invert" />
            <p className="mt-5 max-w-[300px] text-[15px] leading-[22px] text-white/70">
              Soluções em identificação, etiquetas e impressão térmica para todo o Brasil.
            </p>
            <a href={WA_DEFAULT} className="cm-btn mt-6 !bg-cm-green !text-cm-footer">
              Falar no WhatsApp
            </a>
          </div>
          {FOOTER_COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-[14px] text-[18px] font-medium">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3 className="mb-[14px] text-[18px] font-medium">Contato</h3>
            <ul className="space-y-3 text-[15px] leading-6 text-white/70">
              <li>
                <a href={`tel:${COMPANY.phoneHref}`} className="hover:text-white">
                  {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={WA_DEFAULT} className="hover:text-white">
                  WhatsApp {COMPANY.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                  {COMPANY.email}
                </a>
              </li>
              <li>{COMPANY.hours}</li>
              <li>{COMPANY.addressLines.join(" · ")}</li>
            </ul>
            <h3 className="mb-4 mt-8 text-[18px] font-medium">Siga a Camasso</h3>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-cm-green hover:text-cm-footer"
                >
                  <SocialIcon name={s.label} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="cm-container border-t border-white/10 pb-10 pt-6 text-center text-[13px] leading-[20px] text-white/60">
        Copyright © 2020 - {new Date().getFullYear()} {COMPANY.name}. Todos os direitos reservados.
        <br />
        CNPJ: {COMPANY.cnpj} · Razão social: {COMPANY.legalName}
      </div>
    </footer>
  );
}
