"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { BLOG_CATS, POSTS, type BlogCat } from "@/lib/blog";
import { PostCard } from "./PostCard";

const norm = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Lista do blog: destaque (mais recente), filtro por tema e busca. */
export function BlogIndex() {
  const [cat, setCat] = useState<BlogCat | null>(null);
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const k = norm(q.trim());
    return POSTS.filter((p) => (!cat || p.cat === cat) && (!k || norm(`${p.title} ${p.excerpt} ${p.cat}`).includes(k)));
  }, [cat, q]);
  const filtering = cat !== null || q.trim() !== "";
  const [first, ...rest] = list;
  const count = (c: BlogCat) => POSTS.filter((p) => p.cat === c).length;

  return (
    <section className="pb-[clamp(64px,8vw,120px)]">
      <div className="cm-container">
        <div className="flex flex-col items-center gap-4">
          <label className="relative w-full max-w-[520px]">
            <Search size={18} className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-cm-text/60" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar artigo"
              aria-label="Buscar artigo"
              className="h-12 w-full rounded-full border border-black/10 bg-white pl-12 pr-5 text-[15px] text-cm-dark outline-none transition-colors focus:border-cm-green"
            />
          </label>
          <div className="no-scrollbar -mx-[var(--cm-gx)] flex max-w-[100vw] gap-2 overflow-x-auto px-[var(--cm-gx)] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {[null, ...BLOG_CATS].map((c) => {
              const on = cat === c;
              return (
                <button
                  key={c ?? "todos"}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${on ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-black/10 bg-white text-cm-dark hover:border-cm-green"}`}
                >
                  {c ?? "Todos"} <span className={on ? "text-white/75" : "text-cm-text/60"}>{c ? count(c) : POSTS.length}</span>
                </button>
              );
            })}
          </div>
        </div>

        {list.length === 0 ? (
          <p className="mt-14 text-center text-[16px] text-cm-text">Nenhum artigo encontrado.</p>
        ) : (
          <>
            {!filtering && first && (
              <div data-reveal="card" className="mt-10 lg:mt-14">
                <PostCard post={first} big />
              </div>
            )}
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5">
              {(filtering ? list : rest).map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
