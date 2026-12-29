import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { BlogIndex } from "@/components/pages/blog/BlogIndex";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/" },
  title: "Blog | Camasso",
  description: "Guias práticos sobre pulseiras de identificação, etiquetas, ribbons, unitarização, impressoras térmicas, autoatendimento e outsourcing.",
};

export default function Page() {
  return (
    <PageShell>
      <section className="pb-10 pt-[130px] text-center lg:pb-12 lg:pt-[160px]">
        <div className="cm-container">
          <p data-reveal className="text-[15px] font-semibold uppercase tracking-[0.18em] text-cm-green-dark">Conteúdos · {POSTS.length} artigos</p>
          <h1 data-reveal style={{ ["--d" as string]: "80ms" }} className="mx-auto mt-4 max-w-[900px] text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-cm-dark sm:text-[54px] lg:text-[64px]">
            Blog. <span className="text-cm-green-dark">Conteúdo para a sua operação.</span>
          </h1>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]">
            Guias práticos para escolher pulseiras, etiquetas, ribbons e equipamentos, com base nos nossos catálogos.
          </p>
        </div>
      </section>
      <BlogIndex />
      <CtaBand origem="blog" />
    </PageShell>
  );
}
