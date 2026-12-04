import type { Metadata } from "next";
import { MarcoTienda } from "@/components/encabezado";
import "./globals.css";

export const metadata: Metadata = {
  title: "El Trompo Feliz",
  icons: { apple: "/marca/trompo.png" },
  description: "Tienda virtual de juguetes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <MarcoTienda>{children}</MarcoTienda>
      </body>
    </html>
  );
}
