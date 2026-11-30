import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { negocio } from "@/lib/negocio";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `Reparación de celulares, consolas y PC | ${negocio.nombre}`,
  description:
    "Servicio técnico de celulares, consolas, PC y otros equipos electrónicos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
