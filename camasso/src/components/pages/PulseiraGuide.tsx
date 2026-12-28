/** Guia "qual pulseira escolher" na categoria Pulseiras: durabilidade x custo x segmento, conforme os catálogos e orientação comercial da Camasso. */
const ROWS: { tipo: string; dur: string; res: string; imp: string; seg: string }[] = [
  { tipo: "Premium (adulto, infantil e neonatal)", dur: "10 dias", res: "Alta", imp: "Térmico direto", seg: "Hospitalar" },
  { tipo: "Cartucho (ZD510 e HC100)", dur: "10 dias", res: "Alta", imp: "Transferência térmica", seg: "Hospitalar" },
  { tipo: "Classificação em rolo", dur: "10 dias", res: "Alta", imp: "Térmico direto", seg: "Hospitalar, eventos, parques e outros" },
  { tipo: "Soft", dur: "5 dias", res: "Média", imp: "Térmico direto", seg: "Hospitalar, eventos, parques e outros" },
  { tipo: "Classificação em folha", dur: "1 dia", res: "Baixa", imp: "Transferência térmica", seg: "Hospitalar, eventos, parques e outros" },
  { tipo: "DIA (pronto atendimento)", dur: "1 dia", res: "Baixa", imp: "Transferência térmica", seg: "Hospitalar (pronto atendimento)" },
];

export function PulseiraGuide() {
  return (
    <section className="cm-container pb-[clamp(48px,6vw,88px)]">
      <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[32px]">Qual pulseira escolher?</h2>
      <p className="mt-3 max-w-[900px] text-[17px] leading-[28px] text-cm-text">
        Pulseiras servem a muitos segmentos: hospitais e laboratórios, mas também eventos, festivais, shows, parques, piscinas e controle de acesso. A escolha depende de quanto tempo a pulseira precisa durar: quanto maior a durabilidade e a resistência, maior o custo. A pulseira em folha dura menos e custa bem menos que a de classificação em rolo, que dura mais. As linhas Premium e Cartucho são hospitalares; Soft e as de classificação atendem também outros segmentos.
      </p>
      <div className="mt-6 overflow-x-auto rounded-[18px] border border-black/10 bg-white">
        <table className="w-full min-w-[720px] text-left text-[15px]">
          <thead className="bg-[#f4f8f6] text-[13px] text-cm-text">
            <tr>
              {["Tipo", "Duração mínima", "Resistência", "Impressão", "Indicada para"].map((h) => (
                <th key={h} className="px-5 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {ROWS.map((r) => (
              <tr key={r.tipo}>
                <td className="px-5 py-3.5 font-semibold text-cm-dark">{r.tipo}</td>
                <td className="px-5 py-3.5 text-cm-dark">{r.dur}</td>
                <td className="px-5 py-3.5 text-cm-dark">{r.res}</td>
                <td className="px-5 py-3.5 text-cm-dark">{r.imp}</td>
                <td className="px-5 py-3.5 text-cm-dark">{r.seg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
