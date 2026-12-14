"use client";

import { BlogIcon, FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "../shared/icons";
import { FOOTER_COLS, ROLES, S } from "./data";

const SOCIAL = [
  { href: "https://web.facebook.com/SimpressOficial", icon: <FacebookIcon />, label: "Facebook" },
  { href: "https://br.linkedin.com/company/simpress", icon: <LinkedinIcon />, label: "LinkedIn" },
  { href: "https://www.youtube.com/user/TVSimpress", icon: <YoutubeIcon />, label: "YouTube" },
  { href: "https://blog.simpress.com.br/", icon: <BlogIcon />, label: "Blog" },
  { href: "https://www.instagram.com/simpress/", icon: <InstagramIcon />, label: "Instagram" },
];

const linkCls = "block text-[16px] leading-6 text-white/60 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer id="footer" className="bg-sp-footer text-white">
      <div className="px-5 pb-[40px] pt-[70px] xl:px-10">
        <div className="flex flex-wrap items-center gap-x-[66px] gap-y-4">
          <img src={`${S}/simpress-outsourcing-de-impressao-e-gestao-de-documentos-logo-branco.svg`} alt="Simpress An HP Company" width={280} height={80} className="h-20 w-[280px]" />
          <div className="text-white/70">Fique por dentro das nossas novidades!</div>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="mt-10 grid gap-[15px] sm:grid-cols-2 xl:flex xl:items-center">
          <input className="sp-foot-field xl:w-[257px]" placeholder="Nome para Contato" />
          <input className="sp-foot-field xl:w-[257px]" placeholder="Email" />
          <input className="sp-foot-field xl:w-[257px]" placeholder="Empresa" />
          <select defaultValue="CEO" className="sp-foot-field xl:w-[257px]">
            {ROLES.map((r) => (
              <option key={r} className="text-sp-text">
                {r}
              </option>
            ))}
          </select>
          <button type="submit" className="sp-btn sp-grad px-[30px] text-white">
            Cadastrar
          </button>
        </form>

        <div className="mt-[112px] grid gap-10 sm:grid-cols-2 xl:grid-cols-5 xl:gap-10">
          {FOOTER_COLS.map((col, ci) => (
            <div key={ci}>
              {col.map((g, gi) => (
                <div key={g.title} className={gi > 0 ? "mt-10" : ""}>
                  <h3 className="mb-[10px] text-[17px] font-semibold leading-[23.8px] text-white">{g.title}</h3>
                  <ul className="space-y-[10px]">
                    {g.links.map((l) => {
                      const cls = `${linkCls} ${"indent" in l && l.indent ? "pl-[29px]" : ""} ${"bold" in l && l.bold ? "!font-semibold !text-white !text-[17px]" : ""}`;
                      return (
                        <li key={l.label}>
                          {"href" in l && l.href ? (
                            <a href={l.href} className={cls}>
                              {l.label}
                            </a>
                          ) : (
                            <span className={cls}>{l.label}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {g.title === "Contato exclusivo clientes" && (
                    <div className="mt-[10px] text-white/70">
                      <span className="block">Ligação e WhatsApp</span>
                      <p className="mt-[10px]">(11) 2103-9753</p>
                    </div>
                  )}
                </div>
              ))}
              {ci === 3 && (
                <div className="mt-10">
                  <h3 className="mb-5 text-[17px] font-semibold leading-[23.8px] text-white">Redes Sociais</h3>
                  <div className="flex gap-[15px]">
                    {SOCIAL.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        aria-label={s.label}
                        className="flex size-8 items-center justify-center rounded-full bg-white shadow-[-5px_-5px_15px_0_rgba(255,255,255,0.03),4px_4px_12px_0_rgba(0,0,0,0.2)]"
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="flex flex-col items-center gap-5 sm:col-span-2 xl:col-span-1">
            <img src={`${S}/Empresa-B-Certificada-Logo-White-RGB.svg`} alt="Empresa B Certificada" width={136} height={200} className="h-[200px] w-[136px]" />
            <img src={`${S}/Selo-claro-horizontal-perto-digital-7adf4920.png`} alt="Selo Perto, ferramenta de acessibilidade digital" width={237} height={141} className="h-[141px] w-[237px] object-contain" />
          </div>
        </div>
      </div>
      <div className="px-5 pb-10 pt-5 text-center text-[14px] leading-[21px] text-white/60">
        © Simpress . Todos os Direitos Reservados. By{" "}
        <a href="https://next4.com.br/" className="text-white">
          Next4
        </a>
        .
      </div>
    </footer>
  );
}
