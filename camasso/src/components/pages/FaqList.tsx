/** FAQ com o botão "+" (modelo aprovado na página de Outsourcing): caixa cinza arredondada, perguntas que abrem e fecham. */
export function FaqList({ items, className = "" }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <div className={`divide-y divide-black/10 rounded-[24px] bg-[#e9efec] ${className}`}>
      {items.map((f, i) => (
        <details key={f.q} className="group px-6 py-5" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium text-cm-dark [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-[20px] leading-none text-cm-green-dark transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 pr-10 text-[16px] leading-[25px] text-cm-text">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
