import fs from "node:fs/promises";
import path from "node:path";
const B = "https://simpress.com.br/";
const OUT = "public/sites/simpress-com-br-baeae81c/shared";
const files = `wp-content/themes/yootheme/cache/5f/Logos-Simpress_Prancheta-1-5f50c803.webp
wp-content/themes/yootheme/cache/11/Logos-Simpress_Prancheta-1-11d30763.webp
wp-content/themes/yootheme/cache/aa/banner_site_v2-aa5480ed.webp
wp-content/themes/yootheme/cache/65/Confianca-pra-avancar-655b2928.webp
wp-content/uploads/2022/04/simpress-simprinter-logo.svg
wp-content/uploads/2022/04/simpress-simmobile-logo.svg
wp-content/uploads/2022/04/simpress-simpc-logo.svg
wp-content/uploads/2022/04/simpress-simautomation-logo.svg
wp-content/uploads/2026/07/simpress-simmeeting-logo.svg
wp-content/themes/yootheme/cache/2d/segmento-logistica-2d293ab2.png
wp-content/themes/yootheme/cache/89/segmento-educacao-890587fe.png
wp-content/themes/yootheme/cache/52/segmento-saude-52a98498.png
wp-content/themes/yootheme/cache/7c/segmento-varejo-7cfbfa43.png
wp-content/themes/yootheme/cache/f8/segmento-industria-f8b0f85f.png
wp-content/themes/yootheme/cache/14/segmento-governo-149a3529.png
wp-content/uploads/2022/10/solucao-simpc.png
wp-content/uploads/2022/10/solucao-simmobile.png
wp-content/uploads/2022/10/solucao-simautomation.png
wp-content/uploads/2022/10/solucao-simprinter.png
wp-content/uploads/2022/04/simpress-conte-conosco-para-simplificar-o-seu-negocio-1.svg
wp-content/themes/yootheme/cache/02/selo-valor-1000-02d1d77b.png
wp-content/themes/yootheme/cache/1c/selo-exame-melhores-1c5ce8b8.png
wp-content/themes/yootheme/cache/47/selo-android-enterprise-4736dd61.png
wp-content/themes/yootheme/cache/97/selo-ghg-protocol-97b4fc7b.png
wp-content/themes/yootheme/cache/bb/samsung-knox-premium-msp-selo-bbcbcb0f.png
wp-content/themes/yootheme/cache/8e/selo-ranking-1-8e178dbe.png
wp-content/themes/yootheme/cache/ea/selo-informatica-hoje-1-1-ead2f8f6.png
wp-content/themes/yootheme/cache/6c/selo-informatica-hoje-3-1-6c45670b.png
wp-content/themes/yootheme/cache/f9/selo-informatica-hoje-2-1-f935b39e.png
wp-content/uploads/2022/04/logo-simpress-hp-company.svg
wp-content/uploads/2026/07/Empresa-B-Certificada-Logo-White-RGB.svg
wp-content/themes/yootheme/cache/7a/Selo-claro-horizontal-perto-digital-7adf4920.png
wp-content/uploads/2023/02/simpress-outsourcing-de-impressao-e-gestao-de-documentos-logo-branco.svg
wp-content/themes/simpress/imgs/fale-com-um-especialista.svg
wp-content/themes/simpress/imgs/whats-app.png
wp-content/uploads/2022/04/cropped-favicon96x96-1-32x32.png
wp-content/uploads/2022/04/cropped-favicon96x96-1-192x192.png`.split("\n");
await fs.mkdir(OUT, { recursive: true });
let ok = 0;
for (let i = 0; i < files.length; i += 4) {
  await Promise.all(files.slice(i, i + 4).map(async (f) => {
    try {
      const r = await fetch(B + f);
      if (!r.ok) throw new Error(r.status);
      await fs.writeFile(path.join(OUT, path.basename(f)), Buffer.from(await r.arrayBuffer()));
      ok++;
    } catch (e) { console.log("FAIL", f, e.message); }
  }));
}
console.log("downloaded", ok, "/", files.length);
