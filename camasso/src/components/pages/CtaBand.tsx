import { ContactForm } from "@/components/sections/ContactForm";

/** Fechamento das páginas internas: sempre o formulário (nunca botão direto para o WhatsApp; WhatsApp só no rodapé). */
export function CtaBand({ title = "Vamos conversar sobre a sua operação?", text = "Conte o que você precisa e um especialista indica o equipamento, o insumo e o modelo ideais.", origem = "pagina-interna", tipo = "" }: { title?: string; text?: string; origem?: string; tipo?: string }) {
  return <ContactForm heading={title} intro={text} origem={origem} defaultTipo={tipo} />;
}
