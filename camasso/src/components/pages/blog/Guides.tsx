import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import { PostCard } from "./PostCard";

/** Artigos do blog ligados a uma página: 3 cards e, se `all`, os outros em lista de links. */
export function Guides({ posts, title, all = false, className = "" }: { posts: BlogPost[]; title: string; all?: boolean; className?: string }) {
  if (!posts.length) return null;
  const rest = all ? posts.slice(3) : [];
  const [first, ...words] = title.split(" ");
  return (
    <section className={className}>
      <div className="cm-container">
        <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] text-cm-text sm:text-[34px]">
          <span className="text-cm-green-dark">{first}</span> {words.join(" ")}
        </h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <li key={p.slug} data-reveal="card" style={{ ["--d" as string]: `${i * 90}ms` }} className={i === 2 ? "sm:max-lg:hidden" : ""}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
        {rest.length > 0 && (
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {rest.map((p) => (
              <li key={p.slug} className="border-b border-black/10">
                <Link href={`/blog/${p.slug}/`} className="group flex items-center justify-between gap-4 py-3.5 text-[16px] leading-[23px] text-cm-dark transition-colors hover:text-cm-green-dark">
                  {p.title}
                  <ArrowRight size={17} className="shrink-0 text-cm-green-dark transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
