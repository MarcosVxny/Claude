import type { Metadata } from "next";
import { LegalPage } from "@/components/pages/LegalPage";
import { COMPANY } from "@/components/sections/data";

export const metadata: Metadata = {
  alternates: { canonical: "/termos-de-uso/" },
  title: "Termos de Uso | Camasso",
  description: "Condições de uso do site da Camasso.",
};

export default function Page() {
  return (
    <LegalPage
      title="Termos de Uso"
      description="Condições para usar o site da Camasso e os seus canais de contato."
      updated="dezembro de 2026"
      sections={[
        { title: "Aceite", body: [`Ao acessar este site, operado por ${COMPANY.legalName} (CNPJ ${COMPANY.cnpj}), você concorda com estes Termos de Uso e com a nossa Política de Privacidade. Se não concordar, não utilize o site.`] },
        { title: "Finalidade do site", body: ["O site apresenta as soluções da Camasso (outsourcing de equipamentos, insumos e serviços) e permite que você entre em contato com o nosso time comercial. As informações têm caráter informativo e não constituem oferta vinculante: condições, preços e disponibilidade são definidos em proposta comercial."] },
        { title: "Informações dos produtos", body: ["Especificações, imagens e catálogos podem ser atualizados sem aviso prévio. Imagens são ilustrativas. Em caso de divergência, vale a proposta comercial e o contrato firmado com a Camasso."] },
        {
          title: "Uso adequado",
          body: ["Ao usar o site, você se compromete a:", ["Informar dados verdadeiros nos formulários", "Não usar o site para fins ilícitos ou para enviar conteúdo ofensivo, spam ou código malicioso", "Não tentar acessar áreas restritas, contornar mecanismos de segurança ou automatizar acessos"]],
        },
        { title: "Propriedade intelectual", body: ["Textos, marcas, logotipos, imagens, catálogos e o layout do site pertencem à Camasso ou a seus parceiros e são protegidos por lei. É proibido copiar, reproduzir ou distribuir esse conteúdo sem autorização prévia por escrito. Marcas de terceiros citadas pertencem aos seus respectivos titulares."] },
        { title: "Links e serviços de terceiros", body: ["O site pode conter links ou integrações com serviços de terceiros (como WhatsApp e Google reCAPTCHA). A Camasso não se responsabiliza pelo conteúdo ou pelas práticas desses serviços, que têm termos e políticas próprios."] },
        { title: "Responsabilidade", body: ["A Camasso se empenha para manter o site disponível e as informações corretas, mas não garante funcionamento ininterrupto nem a ausência de erros, e não responde por danos decorrentes do uso indevido do site."] },
        { title: "Alterações", body: ["Estes termos podem ser alterados a qualquer momento. A versão em vigor é sempre a publicada nesta página."] },
        { title: "Contato e foro", body: [`Dúvidas: ${COMPANY.email} ou ${COMPANY.phone}. Estes termos seguem a legislação brasileira, e fica eleito o foro da comarca de Barueri (SP) para resolver eventuais questões.`] },
      ]}
    />
  );
}
