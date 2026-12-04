import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TarjetaJuguete } from "@/components/tarjeta-juguete";
import type { JugueteCatalogo } from "@/lib/juguetes";

vi.mock("@/components/boton-agregar-carrito", () => ({
  BotonAgregarCarrito: () => <button type="button">Agregar</button>,
}));

const TROMPO: JugueteCatalogo = {
  id: 1,
  nombre: "Trompo de madera clásico",
  precio: 12.9,
  imagenUrl: "https://placehold.co/600x400/FDE68A/7C2D12?text=Trompo%20de%20madera",
  edadMinima: 6,
  edadMaxima: 12,
  stock: 37,
  agotado: false,
  categoria: { id: 1, nombre: "Juegos tradicionales" },
};

describe("TarjetaJuguete (HU-01)", () => {
  it("muestra imagen, nombre, precio en soles, categoría y edad recomendada", () => {
    render(<TarjetaJuguete juguete={TROMPO} />);

    expect(screen.getByRole("img", { name: "Trompo de madera clásico" })).toHaveAttribute(
      "src",
      "/juguetes/trompo-de-madera-clasico.webp",
    );
    expect(screen.getByRole("link", { name: "Trompo de madera clásico" })).toHaveAttribute("href", "/juguetes/1");
    expect(screen.getByText("S/ 12.90")).toBeInTheDocument();
    expect(screen.getByText("Juegos tradicionales")).toBeInTheDocument();
    expect(screen.getByText("de 6 a 12 años")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Agregar" })).toBeInTheDocument();
  });

  it("un juguete sin stock se marca «Agotado» y no tiene botón para agregar", () => {
    render(<TarjetaJuguete juguete={{ ...TROMPO, stock: 0, agotado: true }} />);

    expect(screen.getByText("Agotado")).toBeInTheDocument();
    expect(screen.getByText("Juegos tradicionales")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Agregar" })).not.toBeInTheDocument();
  });
});
