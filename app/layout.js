import { albertSans } from './fonts';
import "./globals.css";

export const metadata = {
  title: "Héloïse Rigaux - Portfolio",
  description: "Portfolio d'Héloïse Rigaux - Étudiante à l'Université de Technologie de Troyes (ISI)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={albertSans.className}>
      <head>
        <link rel="preload" as="image" href="/portfolio/img/background.jpg" />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D49C6A] focus:text-black focus:rounded-md focus:font-semibold"
        >
          Aller au contenu principal
        </a>
        <div className="bg-layer" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
