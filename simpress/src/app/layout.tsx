import type { Metadata } from "next";
import { Titillium_Web } from "next/font/google";
import "./globals.css";

const titillium = Titillium_Web({
  variable: "--font-titillium",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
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
    <html lang="pt-BR" className={`${titillium.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
