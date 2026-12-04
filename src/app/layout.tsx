import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Cafeterias",
  description: "Meu ranking pessoal de cafeterias em São Paulo.",
};

// Tema de cores pela URL, para comparar: ?tema=pistache, rosa, amarelo ou cobalto.
const scriptTema = `(function(){var t=new URLSearchParams(location.search).get("tema");if(t)document.documentElement.dataset.tema=t;})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
