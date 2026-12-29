import type { Product } from "./catalog";

/**
 * Filtro "Onde você vai usar?" da listagem de modelos: a dor do cliente, não a linha do produto.
 * Cada opção casa com os mercados que o CATÁLOGO de cada produto lista (campo `mercados`); sem mercados,
 * usa o resumo e a descrição (também tirados do catálogo). Na página só aparecem as opções que separam produtos.
 */
export type Uso = { label: string; re: RegExp };

export const USOS: Uso[] = [
  { label: "Hospital e clínica", re: /hospit|clínic|ambulat|centros? médic|consultório/i },
  { label: "Pronto atendimento e triagem", re: /pronto|\bUPAs?\b|emergência|triagem/i },
  { label: "Maternidade e recém-nascido", re: /matern|neonat|parto|recém-nascid/i },
  { label: "Pediatria", re: /pediátr|pediatria|infantil|crianç/i },
  { label: "Laboratório", re: /laborat|diagnóstic|exames/i },
  { label: "Farmácia", re: /farmác|farmacêut/i },
  { label: "Eventos, festivais e shows", re: /evento|festiva|show/i },
  { label: "Parques, piscinas e clubes", re: /parque|piscina|entretenimento/i },
  { label: "Hotelaria e resorts", re: /hotel|resort/i },
  { label: "Controle de acesso e visitantes", re: /controle de acesso|visitante/i },
  { label: "Indústria", re: /indústri|industri|químic|automotiv|produção/i },
  { label: "Logística e armazém", re: /logíst|armaz|distribui|remessa|transporte|estoque|código de barras/i },
  { label: "Varejo e supermercado", re: /varejo|supermerc|lojas?\b|conveniência|quiosque|promocional|comerci|PDV/i },
  { label: "Restaurante e food service", re: /restaurant|fast-food|food service/i },
  { label: "Alimentos e bebidas", re: /aliment|bebida/i },
  { label: "Cosméticos", re: /cosmét/i },
  { label: "Patrimônio e ativo fixo", re: /patrimôn|patrimoni|ativo fixo|ativos/i },
  { label: "Escola e treinamento", re: /escola|ensino|universidade|treinamento|biblioteca/i },
  { label: "Reuniões e empresas", re: /reuni|corporativ/i },
];

const text = (p: Product) => (p.mercados?.length ? p.mercados.join(" | ") : `${p.short} ${p.description}`);
export const usoMatch = (p: Product, u: Uso) => u.re.test(text(p));

/** Opções da lista: as que casam com ao menos 1 produto. Se nenhuma separa produtos (ex.: totens com os mesmos mercados), o filtro não aparece. */
export function usosFor(products: Product[]): Uso[] {
  if (products.length < 2) return [];
  const count = (u: Uso) => products.filter((p) => usoMatch(p, u)).length;
  const list = USOS.filter((u) => count(u) > 0);
  return list.some((u) => count(u) < products.length) ? list : [];
}
