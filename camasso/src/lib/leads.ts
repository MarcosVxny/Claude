/**
 * Formulário de contato (home): interesses, mensagem do WhatsApp e integrações.
 *
 * CRM: quando o endpoint for definido (NEXT_PUBLIC_CRM_ENDPOINT no build), o formulário envia
 * os dados do lead para ele (navigator.sendBeacon, JSON) antes de abrir o WhatsApp.
 * reCAPTCHA v3: quando NEXT_PUBLIC_RECAPTCHA_SITE_KEY for definida, o script do Google é carregado,
 * o token vai junto no envio ao CRM e o aviso do reCAPTCHA aparece no formulário.
 */
export const CRM_ENDPOINT = process.env.NEXT_PUBLIC_CRM_ENDPOINT ?? "";
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

export type InterestGroup = { id: "outsourcing" | "insumos"; label: string; hint: string; items: { id: string; label: string; phrase: string }[] };

/** `phrase` entra na mensagem: "Olá! Tenho interesse em {phrase}." */
export const INTEREST_GROUPS: InterestGroup[] = [
  {
    id: "outsourcing",
    label: "Outsourcing de equipamentos",
    hint: "Comodato com manutenção, no estado de SP",
    items: [
      { id: "impressoras", label: "Impressoras térmicas", phrase: "outsourcing de impressoras térmicas" },
      { id: "totens", label: "Totens de autoatendimento", phrase: "outsourcing de totens de autoatendimento" },
      { id: "pdvs", label: "PDVs", phrase: "outsourcing de PDVs" },
      { id: "telas", label: "Telas interativas", phrase: "outsourcing de telas interativas" },
      { id: "notebooks", label: "Notebooks", phrase: "outsourcing de notebooks" },
    ],
  },
  {
    id: "insumos",
    label: "Insumos",
    hint: "Fabricação própria, entrega em todo o Brasil",
    items: [
      { id: "pulseiras", label: "Pulseiras", phrase: "pulseiras de identificação" },
      { id: "etiquetas", label: "Etiquetas", phrase: "etiquetas" },
      { id: "ribbons", label: "Ribbons", phrase: "ribbons" },
      { id: "unitarizacao", label: "Unitarização", phrase: "embalagens de unitarização" },
    ],
  },
];

export type Lead = {
  nome: string;
  sobrenome: string;
  empresa: string;
  localizacao: string;
  email: string;
  telefone: string;
  tipo: string;
  interesses: string[];
  mensagem: string;
};

const joinPt = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} e ${xs[xs.length - 1]}`);

/** Mensagem que abre no WhatsApp, moldada pelo que foi escolhido no formulário. */
export function whatsappMessage(l: Lead) {
  const group = INTEREST_GROUPS.find((g) => g.id === l.tipo);
  const phrases = (group?.items ?? []).filter((i) => l.interesses.includes(i.id)).map((i) => i.phrase);
  // "outsourcing de A e outsourcing de B" → "outsourcing de A e B"
  const text = group?.id === "outsourcing" && phrases.length > 1 ? `outsourcing de ${joinPt(phrases.map((p) => p.replace("outsourcing de ", "")))}` : joinPt(phrases);
  const lines = [
    `Olá! Tenho interesse em ${text || (group ? group.label.toLowerCase() : "conhecer as soluções da Camasso")}.`,
    `Sou ${[l.nome, l.sobrenome].filter(Boolean).join(" ")}${[l.empresa, l.localizacao].some(Boolean) ? ` (${[l.empresa, l.localizacao].filter(Boolean).join(" – ")})` : ""}.`,
    l.mensagem && l.mensagem,
  ].filter(Boolean);
  return lines.join("\n");
}
