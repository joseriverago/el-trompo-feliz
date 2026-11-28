import type { Metadata } from "next";
import { VistaAdminCategorias } from "@/components/vista-admin-categorias";

export const metadata: Metadata = {
  title: "Categorías · Administración · El Trompo Feliz",
};

export default function PaginaAdminCategorias() {
  return <VistaAdminCategorias />;
}
