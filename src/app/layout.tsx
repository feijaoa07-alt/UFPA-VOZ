import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const titulo = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-titulo" });
const corpo = Source_Sans_3({ subsets: ["latin"], variable: "--f-corpo" });

export const metadata: Metadata = {
  title: "UFPA Voz – Guamá",
  description: "Relatos, sugestões e elogios de alunos do campus Guamá. Projeto independente, sem vínculo oficial com a UFPA.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${corpo.variable}`}>
      <body>
        <header className="topo">
  <Link href="/" className="marca">UFPA Voz</Link>
  <nav className="menu">
    <Link href="/sobre">Quem somos</Link>
    <Link href="/novo" className="botao">Publicar relato</Link>
  </nav>
</header>
        <main>{children}</main>
        <footer className="rodape">Projeto independente de estudantes. Sem vínculo oficial com a UFPA.</footer>
      </body>
    </html>
  );
}
