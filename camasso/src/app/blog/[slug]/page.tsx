import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { PostCard } from "@/components/pages/blog/PostCard";
import { FaqList } from "@/components/pages/FaqList";
import { POSTS, fmtDate, postBy, relatedTo } from "@/lib/blog";
import { metaFrom } from "@/lib/seo";

const BASE = "https://www.camasso.com.br";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBy((await params).slug);
  return p ? metaFrom(`/blog/${p.slug}/`, p.seoTitle ?? p.title, p.seoDesc ?? p.excerpt, p.image, "article") : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBy((await params).slug);
  if (!post) notFound();
  const more = relatedTo(post);
  const url = `${BASE}/blog/${post.slug}/`;
  const images = [post.image, ...post.body.flatMap((s) => (s.img ? [s.img.src] : []))].map((i) => BASE + i);
  const org = { "@type": "Organization", name: "Camasso", url: `${BASE}/` };
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.seoDesc ?? post.excerpt, image: images, datePublished: post.date, inLanguage: "pt-BR", author: org, publisher: org, mainEntityOfPage: url },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Início", "/"], ["Blog", "/blog/"], [post.title, `/blog/${post.slug}/`]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item: BASE + item })) },
    ...(post.faq ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
  ];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article className="pb-[clamp(56px,7vw,104px)] pt-[120px] lg:pt-[150px]">
        <div className="cm-container">
          <div className="mx-auto max-w-[820px] text-center">
            <a href="/blog/" className="inline-flex items-center gap-1.5 text-[14px] font-medium text-cm-green-dark hover:underline">
              <ArrowLeft size={15} /> Blog
            </a>
            <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-cm-green-dark">{post.cat}</p>
            <h1 className="mt-3 text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[42px] lg:text-[52px]">{post.title}</h1>
            <p className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]">{post.excerpt}</p>
            <p className="mt-4 text-[14px] text-cm-text/80">
              {fmtDate(post.date)} · {post.min} min de leitura
            </p>
          </div>
          <div className="relative mx-auto mt-10 aspect-[16/9] max-w-[1040px] overflow-hidden rounded-[28px] bg-white shadow-[0_20px_60px_rgba(6,31,30,0.12)]">
            <img src={post.image} alt={post.alt ?? post.title} className="absolute inset-0 size-full object-contain p-6 lg:p-10" />
          </div>

          <div className="mx-auto mt-12 max-w-[720px] lg:mt-16">
            {post.body.map((s) => (
              <section key={s.h} className="mt-10 first:mt-0">
                <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-cm-dark lg:text-[28px]">{s.h}</h2>
                {s.p?.map((t) => (
                  <p key={t} className="mt-4 text-pretty text-[17px] leading-[29px] text-cm-text lg:text-[18px] lg:leading-[31px]">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-4 space-y-3">
                    {s.list.map((t) => (
                      <li key={t} className="flex gap-3 text-[17px] leading-[28px] text-cm-text lg:text-[18px]">
                        <span aria-hidden className="mt-[11px] size-2 shrink-0 rounded-full bg-cm-green" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="mt-5 overflow-x-auto rounded-[18px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                    <table className={`w-full text-left leading-[21px] sm:text-[16px] sm:leading-[24px] ${s.table.head.length > 3 ? "text-[13px]" : "text-[15px]"}`}>
                      <thead className="bg-cm-green-dark text-white">
                        <tr>
                          {s.table.head.map((h) => (
                            <th key={h} scope="col" className="px-2.5 py-3 font-semibold sm:px-4 lg:px-5">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/10 text-cm-text">
                        {s.table.rows.map((r) => (
                          <tr key={r.join()}>
                            {r.map((c, i) => (
                              <td key={i} className={`px-2.5 py-3 align-top sm:px-4 lg:px-5 ${i === 0 ? "font-medium text-cm-dark" : ""}`}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.img && (
                  <div className="mt-6 overflow-hidden rounded-[22px] bg-white">
                    <img src={s.img.src} alt={s.img.alt} loading="lazy" className="aspect-[16/10] w-full object-contain p-4" />
                  </div>
                )}
              </section>
            ))}

            {post.faq && (
              <section className="mt-12">
                <h2 className="text-[24px] font-semibold leading-[1.2] tracking-[-0.015em] text-cm-dark lg:text-[28px]">Perguntas frequentes</h2>
                <FaqList items={post.faq} className="mt-5" />
              </section>
            )}

            <div className="cm-glass mt-12 rounded-[24px] border border-black/5 p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)] lg:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-cm-green-dark">Produtos citados</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {post.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex items-center gap-1.5 rounded-full bg-cm-green-dark px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-cm-dark">
                      {l.label} <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {post.fontes && (
              <div className="mt-8 text-[14.5px] leading-[23px] text-cm-text">
                <p className="font-semibold text-cm-dark">Fontes</p>
                <ul className="mt-2 space-y-1">
                  {post.fontes.map((f) => (
                    <li key={f.href}>
                      <a href={f.href} target="_blank" rel="noopener" className="underline decoration-black/25 underline-offset-2 hover:text-cm-green-dark">{f.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="pb-[clamp(56px,7vw,104px)]">
        <div className="cm-container">
          <h2 className="text-center text-[28px] font-semibold tracking-[-0.02em] text-cm-dark lg:text-[36px]">
            Leia <span className="text-cm-green-dark">também.</span>
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {more.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand origem="blog" />
    </PageShell>
  );
}
