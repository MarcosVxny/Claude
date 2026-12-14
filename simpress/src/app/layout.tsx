import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const neueHaas = localFont({
  variable: "--font-neue-haas",
  src: [
    { path: "./fonts/NeueHaasGroteskText-Roman.woff2", weight: "400", style: "normal" },
    { path: "./fonts/NeueHaasGroteskText-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/NeueHaasGroteskText-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

const abcWhyte = localFont({
  variable: "--font-abc-whyte",
  src: [
    { path: "./fonts/ABCWhyteInktrap-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ABCWhyteInktrap-Medium.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
});

const S = "/sites/simpress-com-br-baeae81c/shared";

export const metadata: Metadata = {
  title: "Simpress | Outsourcing de Equipamentos de TI para Empresas",
  description:
    "Há 25 anos, líder em outsourcing de equipamentos de TI. Impressoras, notebooks, smartphones, tablets, coletores e videoconferência para a sua empresa.",
  icons: { icon: `${S}/cropped-favicon96x96-1-32x32.png`, apple: `${S}/cropped-favicon96x96-1-192x192.png` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${neueHaas.variable} ${abcWhyte.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
