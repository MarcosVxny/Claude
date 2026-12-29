import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, SEGMENT_LIST } from "@/lib/catalog";
import { POSTS } from "@/lib/blog";

export const dynamic = "force-static";
const B = "https://www.camasso.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ["/", "/equipamentos/", "/insumos/", "/solucoes/outsourcing/", "/quem-somos/", "/suporte/", "/suporte/drivers/", "/catalogos/", "/blog/", "/politica-de-privacidade/", "/termos-de-uso/"];
  CATEGORIES.forEach((c) => urls.push(`/${c.family}/${c.slug}/`));
  PRODUCTS.forEach((p) => {
    const c = CATEGORIES.find((x) => x.slug === p.category);
    if (c) urls.push(`/${c.family}/${c.slug}/${p.slug}/`);
  });
  POSTS.forEach((p) => urls.push(`/blog/${p.slug}/`));
  SEGMENT_LIST.forEach((s) => urls.push(`/${s.slug}/`));
  return urls.map((u) => ({ url: B + u, lastModified: new Date() }));
}
