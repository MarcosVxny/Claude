import { PageShell } from "./PageShell";
import { PageHero } from "./PageHero";

export type LegalSection = { title: string; body: (string | string[])[] };

/** Página de texto legal (Política de Privacidade, Termos de Uso): abertura padrão e seções numeradas. */
export function LegalPage({ title, description, updated, sections }: { title: string; description: string; updated: string; sections: LegalSection[] }) {
  return (
    <PageShell>
      <PageHero title={title} description={description} />
      <section className="cm-container py-[clamp(48px,6vw,96px)]">
        <div className="max-w-[820px]">
          <p className="text-[14px] text-cm-text">Última atualização: {updated}</p>
          {sections.map((s, i) => (
            <div key={s.title} className="mt-10">
              <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.01em] text-cm-dark">
                {i + 1}. {s.title}
              </h2>
              {s.body.map((b, k) =>
                Array.isArray(b) ? (
                  <ul key={k} className="mt-3 list-disc space-y-1.5 pl-6 text-[16px] leading-[26px] text-cm-text">
                    {b.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={k} className="mt-3 text-[16px] leading-[26px] text-cm-text">{b}</p>
                ),
              )}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
