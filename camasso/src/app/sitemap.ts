import type { MetadataRoute } from "next";
import { CATEGORIES, PRODUCTS, SEGMENT_LIST } from "@/lib/catalog";

export const dynamic = "force-static";
const B = "https://www.camasso.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const urls = ["/", "/equipamentos/", "/insumos/", "/solucoes/outsourcing/", "/quem-somos/", "/certificacoes/", "/para-sua-empresa/", "/politica-de-privacidade/", "/termos-de-uso/"];
  CATEGORIES.forEach((c) => urls.push(`/${c.family}/${c.slug}/`));
  PRODUCTS.forEach((p) => {
    const c = CATEGORIES.find((x) => x.slug === p.category);
    if (c) urls.push(`/${c.family}/${c.slug}/${p.slug}/`);
  });
  SEGMENT_LIST.forEach((s) => urls.push(`/para-sua-empresa/${s.slug}/`));
  return urls.map((u) => ({ url: B + u, lastModified: new Date() }));
}
