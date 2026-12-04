import { Catalogo } from "@/components/catalogo";

export default function Inicio() {
  return (
    <main className="pagina-catalogo">
      <h1 className="text-3xl font-bold tracking-tight">Catálogo de juguetes</h1>
      <Catalogo />
    </main>
  );
}
