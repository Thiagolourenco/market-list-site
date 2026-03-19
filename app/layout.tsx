import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ListByMarket – Lista de compras e plano de refeições com IA",
  description:
    "Organize suas listas de compras, planeje refeições com IA e aproveite receitas personalizadas. Tudo em um só app para quem faz compras no mercado.",
  keywords: [
    "lista de compras",
    "plano semanal",
    "receitas",
    "mercado",
    "organização",
    "alimentação",
    "app lista compras",
  ],
  icons: {
    // Next.js (App Router) uses this for the browser tab icon and device icons.
    icon: "/images/icon-market-list.png",
    apple: "/images/icon-market-list.png",
    shortcut: "/images/icon-market-list.png",
  },
  openGraph: {
    title: "ListByMarket – Lista de compras e plano de refeições com IA",
    description:
      "Organize suas listas de compras, planeje refeições com IA e aproveite receitas personalizadas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
