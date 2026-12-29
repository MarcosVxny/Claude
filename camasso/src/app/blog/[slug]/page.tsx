import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { PostCard } from "@/components/pages/blog/PostCard";
import { POSTS, fmtDate, postBy } from "@/lib/blog";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBy((await params).slug);
  return p ? { title: `${p.title} | Blog Camasso`, description: p.excerpt, openGraph: { images: [p.image] }, alternates: { canonical: `/blog/${p.slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBy((await params).slug);
  if (!post) notFound();
  const same = POSTS.filter((p) => p.cat === post.cat && p.slug !== post.slug);
  const more = [...same, ...POSTS.filter((p) => p.cat !== post.cat)].slice(0, 3);

  return (
    <PageShell>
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
            <img src={post.image} alt={post.title} className="absolute inset-0 size-full object-contain p-6 lg:p-10" />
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
              </section>
            ))}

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
