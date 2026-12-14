import { SOLUTIONS } from "./data";

export function Solutions() {
  return (
    <section id="solucoes" className="cm-section bg-cm-muted">
      <div className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {SOLUTIONS.map((s, i) => (
          <a
            key={s.name}
            href={s.href}
            className="group flex flex-col rounded-[14px] bg-[radial-gradient(120%_90%_at_100%_0%,#0f6b45_0%,#0a2a2a_48%,#061f1e_100%)] p-8 text-white shadow-[0_12px_32px_rgba(6,31,30,0.18)] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className={`mb-6 block h-[3px] w-8 ${i % 3 === 2 ? "bg-[#7dd758]" : "bg-cm-green"}`} />
            <span className="text-[26px] font-semibold leading-none tracking-[-0.03em]">{s.name}</span>
            <strong className="mt-3 block text-[14px] font-semibold leading-[19px] text-white">{s.tag}</strong>
            <p className="mt-5 flex-1 text-[15px] leading-[23px] text-white/75">{s.text}</p>
            <span className="mt-6 inline-flex items-center gap-3 text-[15px] font-semibold">
              Saiba mais
              <span className="flex size-8 items-center justify-center rounded-full bg-cm-green text-white transition-transform group-hover:translate-x-1">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M1 7h12M8 2l5 5-5 5" />
                </svg>
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
