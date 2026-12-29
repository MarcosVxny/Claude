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
const PLAN: Record<string, { file: string; vertical?: boolean; label?: string }[]> = {
  "impressora-de-etiqueta-ga2408t": [
    { file: "impressora-de-etiqueta-ga2408t--com-cutter.mp4", label: "Com cutter" },
    { file: "impressora-de-etiqueta-ga2408t--sem-cutter.mp4", label: "Sem cutter" },
    { file: "impressora-de-etiqueta-ga2408t.mp4" },
  ],
  "impressora-de-pulseira-gs2208d": [{ file: "impressora-de-pulseira-gs2208d.mp4" }],
  "pdv-hd780pro": [{ file: "pdv-hd780pro.mp4", vertical: true }],
  "totem-pro": [{ file: "totem-pro.mp4" }],
  "totem-smart": [{ file: "totem-smart.mp4" }],
  "tela-interativa-43": [{ file: "tela-interativa-43.mp4" }],
  "tela-interativa-4k-65-75-86": [{ file: "tela-interativa-4k-65-75-86.mp4" }],
};
/** Insumos com vídeo (pulseiras e etiquetas): mesmo padrão, <slug>.mp4 */
const INSUMOS = [
  "pulseira-premium-adulto", "pulseira-premium-infantil", "pulseira-premium-neonatal", "pulseira-soft", "pulseira-cartucho",
  "pulseira-classificacao-em-rolo", "pulseira-em-folhas", "pulseira-pronto-atendimento", "etiqueta-bopp", "etiqueta-couche", "etiqueta-poliester",
];
INSUMOS.forEach((s) => (PLAN[s] = [{ file: `${s}.mp4` }]));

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
