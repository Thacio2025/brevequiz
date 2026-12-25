import type { Metadata, Viewport } from "next";
import { Crimson_Pro } from "next/font/google";
import "./globals.css";
import { Contador } from "@/components/Contador";

const crimson = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Qual é a sua batalha interior? | Quiz dos Logismoi",
  description:
    "Descubra qual pensamento te sabota. Sabedoria dos Padres do Deserto — Evágrio Pôntico e Cassiano.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={crimson.variable}>
      <body className="antialiased min-h-screen font-serif">
        <Contador />
        {children}
      </body>
    </html>
  );
}
