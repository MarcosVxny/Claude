/* -------------------------------------------------------------------------------------------------
 * Drivers e utilitários (Suporte, v137). Os arquivos ficam no Google Drive da Camasso (leitura pública),
 * para o site não ficar pesado: cada card abre o arquivo no Drive, onde a pessoa baixa.
 * Pasta: https://drive.google.com/drive/folders/1uIVrDKmh_9fpv2AUbS25x88xxkdGex2c
 * Impressora de cada arquivo: a do site oficial da Camasso (PrinterUtility, FWTool, firmware = GS-2208D;
 * POS-58 = cupom 58 mm dos totens). Driver Gprinter, BarTender, NetWinConfig e ZPL Tool valem para as
 * três impressoras de etiqueta/pulseira (mesma fabricante, mesmas emulações TSPL/EPL/ZPL e Ethernet).
 * ----------------------------------------------------------------------------------------------- */

export const DRIVE_FOLDER = "https://drive.google.com/drive/folders/1uIVrDKmh_9fpv2AUbS25x88xxkdGex2c";

export type PrinterKey = "gs2208d" | "ga2408t" | "gi2408t" | "totem58";

export const PRINTERS: { key: PrinterKey; name: string; kind: string; image: string; href: string }[] = [
  { key: "gs2208d", name: "GS-2208D", kind: "Impressora de pulseiras", image: "/img/p/impressora-de-pulseira-gs2208d-1.webp", href: "/equipamentos/impressoras-termicas/impressora-de-pulseira-gs2208d/" },
  { key: "ga2408t", name: "GA-2408T", kind: "Impressora de etiquetas", image: "/img/p/impressora-de-etiqueta-ga2408t-1.webp", href: "/equipamentos/impressoras-termicas/impressora-de-etiqueta-ga2408t/" },
  { key: "gi2408t", name: "GI-2408T", kind: "Impressora industrial", image: "/img/p/impressora-industrial-gi2408t-1.webp", href: "/equipamentos/impressoras-termicas/impressora-industrial-gi2408t/" },
  { key: "totem58", name: "Cupom 58 mm", kind: "Impressora dos totens", image: "/img/p/totem-pro-1.webp", href: "/equipamentos/totens/" },
];

export type DriverGroup = "drivers" | "utilitarios" | "firmware";
export const GROUPS: { key: DriverGroup; title: string }[] = [
  { key: "drivers", title: "Drivers" },
  { key: "utilitarios", title: "Utilitários" },
  { key: "firmware", title: "Firmware" },
];

export type DriverFile = { name: string; file: string; type: string; bytes: number; text: string; group: DriverGroup; printers: PrinterKey[]; id: string };

const LABEL: PrinterKey[] = ["gs2208d", "ga2408t", "gi2408t"];

export const DRIVERS: DriverFile[] = [
  { name: "Driver Gprinter 2024.1", file: "Gprinter_2024.1_M-37.exe", type: "Executável", bytes: 53476968, group: "drivers", printers: LABEL, id: "1-FysygLUG4oQP-pEBfPbfpIt94_gFxKt", text: "Driver de impressão para Windows. Instale antes de imprimir pelo computador." },
  { name: "POS-58 Driver v11.3.0.0", file: "pos-58-driver-11-3-0-0.zip", type: "Arquivo ZIP", bytes: 2833665, group: "drivers", printers: ["totem58"], id: "1XIXkRy9B7NNNa6aZTY1-XUfmskhK9tVs", text: "Driver da impressora de cupom de 58 mm dos totens." },
  { name: "Camasso special edition BarTender 2016 R9", file: "BT2016_R9_3160_UL_Gprinter.exe", type: "Executável", bytes: 214219024, group: "utilitarios", printers: LABEL, id: "1cF-MHJ13qDj4InzbkmCTs_cYfAuJnHeX", text: "Software para criar e imprimir os modelos de etiqueta e pulseira." },
  { name: "PrinterUtility v3.3.47(b)", file: "printerutility-v3-3-47b.exe", type: "Executável", bytes: 4009472, group: "utilitarios", printers: ["gs2208d"], id: "1L2xbZiHDiyYT5b-FkaQsTRY4Ha9-wOm9", text: "Configura a impressora: parâmetros, calibração da mídia e testes." },
  { name: "NetWinConfig", file: "netwinconfig.exe", type: "Executável", bytes: 692224, group: "utilitarios", printers: LABEL, id: "1AWuGBkhbmys0GVwwSmzTfA9ZcMS0RV0e", text: "Configura a rede da impressora (endereço IP) para imprimir via Ethernet." },
  { name: "ZPL Tool", file: "zpltool.exe", type: "Executável", bytes: 603136, group: "utilitarios", printers: LABEL, id: "19BJEEDmh2Hs7VQaVqOE2ET5AJM3UbP-I", text: "Envia e testa comandos ZPL direto na impressora." },
  { name: "FWTool v2.3.24(b)", file: "fwtool-v2-3-24b.exe", type: "Executável", bytes: 338944, group: "firmware", printers: ["gs2208d"], id: "1mwQkPY3uTajpv-GwFhdMWrTiGyYH1-zB", text: "Grava o firmware na impressora." },
  { name: "Firmware GS-2208D G1.1.3", file: "gs-2208d-firmware-g1-1-3-66a7h5-20251222.gdac", type: "Firmware", bytes: 2904246, group: "firmware", printers: ["gs2208d"], id: "15H_zRqOj1bO86xjFTH0wCFwGrHTeSNwI", text: "Firmware de 22/12/2025. Grave com o FWTool." },
];

export const driveUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export const fmtSize = (b: number) => {
  const mb = b / 1048576;
  if (mb >= 1) return `${mb >= 10 ? Math.round(mb) : mb.toFixed(1).replace(".", ",")} MB`;
  return `${Math.round(b / 1024)} KB`;
};
