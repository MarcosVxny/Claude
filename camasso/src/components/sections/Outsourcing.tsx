import { ExpandCards, type ExpandItem } from "@/components/pages/outsourcing/ExpandCards";

const CARDS: ExpandItem[] = [
  { icon: "printer", name: "Impressoras térmicas", short: "Impressoras", text: "Etiqueta, pulseira e cupom em comodato, com manutenção inclusa.", image: "/img/banners/foto-impressoras-termicas.webp", href: "/equipamentos/impressoras-termicas/" },
  { icon: "totem", name: "Totens de autoatendimento", short: "Totens", text: "Triagem e check-in sem fila, com suporte técnico em São Paulo.", image: "/img/banners/foto-totens.webp", href: "/equipamentos/totens/" },
  { icon: "pdv", name: "PDVs", text: "Terminais touch com impressora, instalados e mantidos pela Camasso.", image: "/img/banners/foto-pdvs.webp", href: "/equipamentos/pdvs/" },
  { icon: "notebook", name: "Notebooks", text: "Para a operação da sua empresa, em compra ou locação.", image: "/img/banners/foto-notebooks.webp", href: "/equipamentos/notebooks/" },
  { icon: "tela", name: "Telas interativas", short: "Telas", text: "4K touch de 43 a 86 polegadas, prontas para uso.", image: "/img/banners/foto-telas-interativas.webp", href: "/equipamentos/telas-interativas/" },
];


/** Cards dos itens em outsourcing: os mesmos cards que se abrem e recolhem da página de Outsourcing, com as fotos. */
export function OutsourcingCards() {
  return (
    <section id="outsourcing-itens" className="pb-[34px] pt-4 lg:pb-[46px] lg:pt-5">
      <div className="cm-container">
        <ExpandCards items={CARDS} />
      </div>
    </section>
  );
}
