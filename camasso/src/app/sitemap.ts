import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, SEGMENT_LIST } from "@/lib/catalog";
import { POSTS } from "@/lib/blog";
import { GALLERY } from "@/lib/productImages";

export const dynamic = "force-static";
const B = "https://www.camasso.com.br";

/** Data da última revisão geral dos textos. Mudar quando o conteúdo mudar de verdade (não usar a data do build). */
const REVISADO = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  const add = (u: string, images: (string | undefined)[] = [], date = REVISADO) =>
    out.push({ url: B + u, lastModified: date, images: [...new Set(images.filter((i): i is string => !!i))].map((i) => B + i) });
  ["/", "/equipamentos/", "/insumos/", "/solucoes/outsourcing/", "/quem-somos/", "/suporte/", "/suporte/drivers/", "/catalogos/", "/blog/", "/politica-de-privacidade/", "/termos-de-uso/"].forEach((u) => add(u));
  CATEGORIES.forEach((c) => add(`/${c.family}/${c.slug}/`, [c.photo, c.image]));
  PRODUCTS.forEach((p) => {
    const c = CATEGORIES.find((x) => x.slug === p.category);
    if (c) add(`/${c.family}/${c.slug}/${p.slug}/`, [p.image, ...(GALLERY[p.slug] ?? [])]);
  });
  POSTS.forEach((p) => add(`/blog/${p.slug}/`, [p.image, ...p.body.map((s) => s.img?.src)], p.date > REVISADO ? p.date : REVISADO));
  SEGMENT_LIST.forEach((s) => add(`/${s.slug}/`, [s.image]));
  return out;
}
