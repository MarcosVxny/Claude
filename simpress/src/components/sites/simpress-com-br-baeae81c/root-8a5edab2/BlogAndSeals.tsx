import { SEALS, S } from "./data";

export function BlogAndSeals() {
  const seals = [...SEALS, ...SEALS];
  return (
    <>
      <section id="blog" className="bg-white py-[70px]">
        <div className="px-5 text-center">
          <h2 className="text-[20px] font-semibold leading-7 text-sp-navy">Blog</h2>
          <div className="mb-5 text-[44px] font-semibold leading-[52.8px] text-sp-navy">Artigos recentes</div>
          <div className="sp-card mx-auto flex size-[110px] items-center justify-center !p-10">
            <span
              className="block size-6 rounded-full border-2 border-sp-muted border-t-sp-text"
              style={{ animation: "sp-spin 1s linear infinite" }}
            />
          </div>
        </div>
      </section>
      <section className="overflow-hidden bg-white py-5">
        <div className="flex w-max" style={{ animation: "sp-marquee 45s linear infinite" }}>
          {seals.map((s, i) => (
            <div key={i} className="flex w-[310px] shrink-0 justify-center">
              <img src={`${S}/${s}`} alt="Selo" width={120} height={120} className="size-[120px] object-contain" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
