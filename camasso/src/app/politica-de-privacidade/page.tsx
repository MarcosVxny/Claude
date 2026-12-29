import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { COMPANY } from "@/components/sections/data";

export const metadata: Metadata = {
  alternates: { canonical: "/politica-de-privacidade/" },
  title: "Política de Privacidade | Camasso",
  description: "Como a Camasso coleta, usa e protege os dados pessoais enviados pelo site, conforme a LGPD.",
};

const C = `${COMPANY.legalName}, CNPJ ${COMPANY.cnpj}, com sede na ${COMPANY.addressLines.join(", ")}`;

export default function Page() {
  return (
    <LegalPage
      title="Política de Privacidade"
      description="Como tratamos os dados que você nos envia pelo site, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
      updated="dezembro de 2026"
      sections={[
        { title: "Quem somos", body: [`Esta política vale para o site da Camasso, operado por ${C} ("Camasso"). A Camasso é a controladora dos dados pessoais tratados por meio deste site.`] },
        {
          title: "Quais dados coletamos",
          body: [
            "Coletamos apenas os dados que você informa nos formulários e canais de contato:",
            ["Nome e sobrenome", "Empresa ou organização", "Cidade e estado", "E-mail e telefone/WhatsApp", "Interesse (por exemplo, outsourcing de equipamentos ou insumos) e a mensagem que você escrever"],
            "Também podem ser coletados dados técnicos de navegação (endereço IP, tipo de navegador e páginas acessadas) para segurança e funcionamento do site.",
          ],
        },
        {
          title: "Para que usamos os dados",
          body: [["Responder ao seu contato e preparar uma proposta comercial", "Registrar o atendimento no nosso sistema de relacionamento com clientes (CRM)", "Abrir a conversa no WhatsApp com a mensagem que você montou no formulário", "Proteger o site contra spam e uso automatizado", "Cumprir obrigações legais e regulatórias"]],
        },
        { title: "Bases legais", body: ["Tratamos os dados com base no seu consentimento ao enviar o formulário, na execução de procedimentos preliminares a um contrato a seu pedido e no legítimo interesse da Camasso em responder e acompanhar contatos comerciais, sempre respeitando seus direitos."] },
        {
          title: "Compartilhamento",
          body: [
            "Não vendemos dados pessoais. Os dados podem ser compartilhados apenas com:",
            ["Fornecedores que operam serviços para a Camasso (como o CRM, hospedagem do site e e-mail), sob dever de confidencialidade", "WhatsApp (Meta), quando você escolhe continuar a conversa por lá", "Google reCAPTCHA, usado para identificar acessos automatizados, sujeito à Política de Privacidade e aos Termos de Serviço do Google", "Autoridades públicas, quando houver obrigação legal"],
          ],
        },
        { title: "Por quanto tempo guardamos", body: ["Os dados ficam armazenados enquanto forem necessários para o atendimento e o relacionamento comercial, ou pelo prazo exigido por lei. Depois disso, são excluídos ou anonimizados."] },
        { title: "Segurança", body: ["Adotamos medidas técnicas e administrativas para proteger os dados contra acesso não autorizado, perda ou alteração. Nenhum sistema é totalmente imune a riscos, mas trabalhamos continuamente para reduzi-los."] },
        {
          title: "Seus direitos",
          body: [
            "Conforme a LGPD, você pode, a qualquer momento:",
            ["Confirmar se tratamos seus dados e acessá-los", "Corrigir dados incompletos ou desatualizados", "Pedir a exclusão, anonimização ou bloqueio de dados desnecessários", "Revogar o consentimento", "Pedir informações sobre com quem compartilhamos seus dados"],
            `Para exercer seus direitos, escreva para ${COMPANY.email} ou ligue para ${COMPANY.phone}.`,
          ],
        },
        { title: "Cookies", body: ["O site pode usar cookies essenciais ao funcionamento e, quando aplicável, cookies de medição de audiência. Você pode bloqueá-los nas configurações do seu navegador; algumas funções podem deixar de funcionar."] },
        { title: "Alterações", body: ["Esta política pode ser atualizada. A data da última atualização fica sempre no topo desta página."] },
      ]}
    />
  );
}
