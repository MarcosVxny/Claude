import fs from "node:fs";
import path from "node:path";

/**
 * Vídeos reais dos produtos (mostrados como mais um card na galeria da página do produto e com selo "Vídeo" na listagem).
 * Coloque o arquivo em public/video/produtos/ com o nome abaixo: se o arquivo não existir, o card não aparece.
 * `vertical`: vídeo 9:16 (fica centralizado com espaço nas laterais, sem cortar).
 * Variações (ex.: com/sem cutter) usam o nome "<produto>--<variação>.mp4".
 */
export type ProductVideo = { src: string; poster?: string; vertical?: boolean; label?: string };

const DIR = "/video/produtos";
// Todos os vídeos recebidos são 9:16 (em pé): ficam centralizados na galeria, sem cortar.
const V = (file: string, label?: string) => ({ file, vertical: true, label });
const PLAN: Record<string, { file: string; vertical?: boolean; label?: string }[]> = {
  "impressora-de-etiqueta-ga2408t": [V("impressora-de-etiqueta-ga2408t--com-cutter.mp4", "Com cutter"), V("impressora-de-etiqueta-ga2408t--sem-cutter.mp4", "Sem cutter")],
  "impressora-de-pulseira-gs2208d": [V("impressora-de-pulseira-gs2208d.mp4")],
  "pdv-hd780pro": [V("pdv-hd780pro.mp4")],
  "totem-pro": [V("totem-pro.mp4")],
  "totem-smart": [V("totem-smart.mp4")],
  // o vídeo mostra a Pulseira Premium (resistência mínima de 10 dias)
  "pulseira-premium-adulto": [V("pulseira-premium.mp4")],
  // vídeo geral de etiquetas (vários tamanhos e materiais)
  "etiqueta-bopp": [V("etiquetas.mp4")],
  "etiqueta-couche": [V("etiquetas.mp4")],
  "etiqueta-poliester": [V("etiquetas.mp4")],
  // telas interativas: o vídeo recebido (escrito "Horion") é da 4K 65/75/86"; a de 43" ainda sem vídeo
  "tela-interativa-43": [{ file: "tela-interativa-43.mp4" }],
  "tela-interativa-4k-65-75-86": [{ file: "tela-interativa-4k-65-75-86.mp4" }],
};

const exists = (rel: string) => fs.existsSync(path.join(process.cwd(), "public", rel));

export function videosOf(slug: string): ProductVideo[] {
  return (PLAN[slug] ?? [])
    .map((v) => ({ ...v, src: `${DIR}/${v.file}` }))
    .filter((v) => exists(v.src))
    .map((v) => {
      const poster = v.src.replace(/\.mp4$/, ".jpg");
      return { src: v.src, vertical: v.vertical, label: v.label, ...(exists(poster) ? { poster } : {}) };
    });
}
