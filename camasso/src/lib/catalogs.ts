/* -------------------------------------------------------------------------------------------------
 * Página Catálogos (Conteúdos > Catálogos, v138): todos os catálogos em PDF da Camasso num lugar só,
 * em cards com a foto do produto e filtro por linha. Os PDFs ficam em /public/catalogos.
 * Gafil (esterilização): só catálogo por enquanto, sem página de produto (pedido do Marcos). Camasso revende.
 * ----------------------------------------------------------------------------------------------- */
import { CATEGORIES, PRODUCTS } from "./catalog";

export type CatalogLine = "pulseiras" | "etiquetas" | "ribbons" | "unitarizacao" | "esterilizacao" | "impressoras" | "totens" | "pdvs" | "telas";

export const LINES: { key: CatalogLine; label: string }[] = [
  { key: "pulseiras", label: "Pulseiras" },
  { key: "etiquetas", label: "Etiquetas" },
  { key: "ribbons", label: "Ribbons" },
  { key: "unitarizacao", label: "Unitarização" },
  { key: "esterilizacao", label: "Esterilização" },
  { key: "impressoras", label: "Impressoras" },
  { key: "totens", label: "Totens" },
  { key: "pdvs", label: "PDVs" },
  { key: "telas", label: "Telas interativas" },
];

export type Catalog = { title: string; line: CatalogLine; file: string; bytes: number; pages: number; image: string; brand?: string; href?: string };

const prod = (slug: string) => PRODUCTS.find((x) => x.slug === slug);
/** Foto do card = a mesma do card do produto; link = a página do produto. */
const img = (slug: string) => prod(slug)?.image ?? "";
const P = (slug: string) => {
  const p = prod(slug);
  const c = p && CATEGORIES.find((x) => x.slug === p.category);
  return p && c ? `/${c.family}/${c.slug}/${p.slug}/` : undefined;
};

export const CATALOGS: Catalog[] = [
  { title: "Pulseira Premium", line: "pulseiras", file: "catalogo-pulseira-premium.pdf", bytes: 1194906, pages: 2, image: img("pulseira-premium-adulto"), href: P("pulseira-premium-adulto") },
  { title: "Pulseira Premium Infantil", line: "pulseiras", file: "catalogo-pulseira-premium-infantil.pdf", bytes: 668901, pages: 1, image: img("pulseira-premium-infantil"), href: P("pulseira-premium-infantil") },
  { title: "Pulseira Premium Neonatal", line: "pulseiras", file: "catalogo-pulseira-neonatal.pdf", bytes: 1034097, pages: 1, image: img("pulseira-premium-neonatal"), href: P("pulseira-premium-neonatal") },
  { title: "Pulseira Soft", line: "pulseiras", file: "catalogo-pulseira-soft.pdf", bytes: 1367041, pages: 2, image: img("pulseira-soft"), href: P("pulseira-soft") },
  { title: "Pulseira em cartucho", line: "pulseiras", file: "catalogo-pulseira-cartucho.pdf", bytes: 3090870, pages: 4, image: img("pulseira-cartucho"), href: P("pulseira-cartucho") },
  { title: "Pulseira de classificação em rolo", line: "pulseiras", file: "catalogo-pulseira-classificacao-rolo.pdf", bytes: 2248031, pages: 2, image: img("pulseira-classificacao-em-rolo"), href: P("pulseira-classificacao-em-rolo") },
  { title: "Pulseira de classificação em folha", line: "pulseiras", file: "catalogo-pulseira-classificacao-folha.pdf", bytes: 4194849, pages: 3, image: img("pulseira-em-folhas"), href: P("pulseira-em-folhas") },
  { title: "Pulseira Dia", line: "pulseiras", file: "catalogo-pulseira-dia.pdf", bytes: 1051659, pages: 2, image: img("pulseira-pronto-atendimento"), href: P("pulseira-pronto-atendimento") },
  { title: "Etiquetas", line: "etiquetas", file: "Catalogo_-_Etiquetas.pdf", bytes: 624966, pages: 2, image: img("etiqueta-couche"), href: "/insumos/etiquetas/" },
  { title: "Ribbon de cera", line: "ribbons", file: "catalogo-ribbon-cera.pdf", bytes: 2341221, pages: 2, image: img("ribbon-cera"), href: P("ribbon-cera") },
  { title: "Ribbon misto", line: "ribbons", file: "catalogo-ribbon-misto.pdf", bytes: 2432569, pages: 2, image: img("ribbon-misto"), href: P("ribbon-misto") },
  { title: "Ribbon de resina", line: "ribbons", file: "catalogo-ribbon-resina.pdf", bytes: 2570427, pages: 2, image: img("ribbon-resina"), href: P("ribbon-resina") },
  { title: "Embalagem de unitarização", line: "unitarizacao", file: "embalagem-de-unitarizacao_1.pdf", bytes: 1134849, pages: 1, image: img("embalagem-unitarizacao"), href: P("embalagem-unitarizacao") },
  { title: "Unitarização: compatibilidade por equipamento", line: "unitarizacao", file: "catalogo-unitarizacao.pdf", bytes: 146619, pages: 1, image: img("compatibilidade-sisnacmed") || img("embalagem-unitarizacao"), href: "/insumos/unitarizacao/" },
  { title: "Rolo de esterilização plano", line: "esterilizacao", brand: "Gafil", file: "catalogo-rolo-esterilizacao.pdf", bytes: 2278891, pages: 1, image: "/img/catalogos/gafil-rolo-esterilizacao.webp" },
  { title: "Envelope de esterilização autosselante", line: "esterilizacao", brand: "Gafil", file: "catalogo-envelope-esterilizacao.pdf", bytes: 1064183, pages: 1, image: "/img/catalogos/gafil-envelope-esterilizacao.webp" },
  { title: "Seladora JG-513", line: "esterilizacao", brand: "Gafil", file: "catalogo-seladora-jg513.pdf", bytes: 627799, pages: 2, image: "/img/catalogos/gafil-seladora-jg513.webp" },
  { title: "Impressora de pulseiras GS-2208D", line: "impressoras", file: "catalogo-impressora-pulseira-gs2208d.pdf", bytes: 1620837, pages: 2, image: img("impressora-de-pulseira-gs2208d"), href: P("impressora-de-pulseira-gs2208d") },
  { title: "Impressora de etiquetas GA-2408T", line: "impressoras", file: "catalogo-impressora-etiqueta-ga2408t.pdf", bytes: 2934933, pages: 2, image: img("impressora-de-etiqueta-ga2408t"), href: P("impressora-de-etiqueta-ga2408t") },
  { title: "Impressora industrial GI-2408T", line: "impressoras", file: "catalogo-impressora-industrial-gi2408t.pdf", bytes: 1791751, pages: 2, image: img("impressora-industrial-gi2408t"), href: P("impressora-industrial-gi2408t") },
  { title: "Impressora de cupom WP80C", line: "impressoras", file: "catalogo-impressora-cupom-wp80c_1.pdf", bytes: 3443427, pages: 2, image: img("impressora-de-cupom-wp80c"), href: P("impressora-de-cupom-wp80c") },
  { title: "Totem Pro", line: "totens", file: "catalogo-totem-pro_1.pdf", bytes: 2118034, pages: 2, image: img("totem-pro"), href: P("totem-pro") },
  { title: "Totem Smart", line: "totens", file: "catalogo-totem-smart_1.pdf", bytes: 4977266, pages: 3, image: img("totem-smart"), href: P("totem-smart") },
  { title: "PDV HD-780Pro", line: "pdvs", file: "catalogo-pdv-pro.pdf", bytes: 1446120, pages: 1, image: img("pdv-hd780pro"), href: P("pdv-hd780pro") },
  { title: "PDV HD-280F", line: "pdvs", file: "catalogo-pdv.pdf", bytes: 139227, pages: 1, image: img("pdv-hd280f"), href: P("pdv-hd280f") },
  { title: "Tela interativa 43”", line: "telas", file: "catalogo-tela-43.pdf", bytes: 3020638, pages: 3, image: img("tela-interativa-43"), href: P("tela-interativa-43") },
  { title: "Telas interativas 65”, 75” e 86”", line: "telas", file: "catalogo-tela-grande.pdf", bytes: 1943682, pages: 3, image: img("tela-interativa-4k-65-75-86"), href: P("tela-interativa-4k-65-75-86") },
];
