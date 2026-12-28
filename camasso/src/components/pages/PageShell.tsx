import type { ReactNode } from "react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";

/** Moldura das páginas internas: menu, conteúdo e rodapé. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="cm-interior flex-1">{children}</main>
      <Footer />
    </>
  );
}
