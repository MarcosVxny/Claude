import { ArrowRight } from "lucide-react";
import { fmtDate, type BlogPost } from "@/lib/blog";

/** Card de artigo: foto do produto inteira (object-contain), categoria, título, resumo e data. */
export function PostCard({ post, big = false }: { post: BlogPost; big?: boolean }) {
  return (
    <a
      href={`/blog/${post.slug}/`}
      className={`group flex h-full overflow-hidden rounded-[24px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)] ${big ? "flex-col lg:flex-row" : "flex-col"}`}
    >
      <div className={`relative overflow-hidden bg-white ${big ? "aspect-[16/10] lg:aspect-auto lg:w-[55%]" : "aspect-[16/10]"}`}>
        <img src={post.image} alt={post.alt ?? post.title} loading="lazy" className="absolute inset-0 size-full object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
      </div>
      <div className={`flex flex-1 flex-col ${big ? "p-6 lg:justify-center lg:p-10" : "p-5"}`}>
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-cm-green-dark">{post.cat}</p>
        <h3 className={`mt-2 font-semibold tracking-[-0.01em] text-cm-dark ${big ? "text-[24px] leading-[30px] lg:text-[32px] lg:leading-[38px]" : "text-[18px] leading-[24px]"}`}>{post.title}</h3>
        <p className={`mt-2 text-cm-text ${big ? "text-[16px] leading-[25px] lg:text-[17px]" : "line-clamp-2 text-[14px] leading-[21px]"}`}>{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-[13px] text-cm-text/80">
          <span>
            {fmtDate(post.date)} · {post.min} min de leitura
          </span>
          <ArrowRight size={16} className="shrink-0 text-cm-green-dark transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </a>
  );
}
