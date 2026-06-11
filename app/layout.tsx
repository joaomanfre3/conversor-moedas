import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Conversor de Moedas",
  description:
    "Converta entre moedas com cotação ao vivo: dólar, euro, libra, iene e mais. Veja a taxa do dia e inverta as moedas num toque. Sem cadastro.",
  applicationName: "Conversor de Moedas",
  openGraph: {
    title: "Conversor de Moedas",
    description: "Converta moedas com cotação ao vivo. Dólar, euro, libra e mais.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
