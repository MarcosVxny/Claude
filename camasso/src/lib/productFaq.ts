import type { Product } from "./catalog";

const SKIP = new Set(["Fabricante", "Fornecedor", "Produto"]);

/** FAQ do produto, montado a partir dos dados do catálogo oficial (cada linha da ficha vira uma pergunta) + perguntas de contratação. */
export function productFaq(p: Product, isEquip: boolean): { q: string; a: string }[] {
  const n = p.name;
  const out: { q: string; a: string }[] = [
    {
      q: `Como contratar ${n}?`,
      a: isEquip
        ? "Pelo botão “Quero contratar outsourcing” desta página, pelo WhatsApp ou pelo formulário do site. No outsourcing, o equipamento vai em comodato, com manutenção, troca de peças e suporte técnico incluídos; também é possível comprar. A nossa equipe entende a operação e envia a proposta."
        : "Pelo botão desta página, pelo WhatsApp ou pelo formulário do site. A nossa equipe confirma modelo, medidas, cores e quantidades e envia a proposta.",
    },
    { q: `O que ${n} atende?`, a: `${p.description} Destaques: ${p.highlights.join("; ")}.` },
  ];
  if (p.mercados?.length) out.push({ q: `Quais mercados ${n} atende?`, a: `${p.mercados.join(", ")}.` });
  const cfg = p.config ?? [];
  for (const c of cfg) out.push({ q: `${c.title} de ${n}: quais as opções?`, a: `${c.desc} Opções: ${c.options.join(", ")}.` });
  const rows: [string, string][] = [...p.specs, ...(p.groups ?? []).flatMap((g) => g.rows.map(([k, v]) => [`${k} (${g.title})`, v] as [string, string]))];
  for (const [k, v] of rows) {
    if (SKIP.has(k)) continue;
    out.push({ q: `${k}: qual a informação para ${n}?`, a: v });
  }
  out.push(
    { q: "A Camasso atende todo o Brasil?", a: "Entregamos insumos e equipamentos em todo o país. O outsourcing, com manutenção e suporte técnico, é atendido no estado de São Paulo." },
    { q: "Posso receber o catálogo?", a: "Pode. Use o botão “Baixar catálogo” em Recursos, nesta página, para abrir o catálogo em PDF." },
  );
  return out;
}
