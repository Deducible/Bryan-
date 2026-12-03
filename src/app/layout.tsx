import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist } from "next/font/google";
import { negocio } from "@/lib/negocio";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
      className={cn("antialiased", inter.variable, spaceGrotesk.variable, "font-sans", geist.variable)}
    >
      {/* Columna de alto mínimo igual a la pantalla: el <main> de cada página
          usa flex-1 para empujar el pie de página al fondo cuando hay poco contenido. */}
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
