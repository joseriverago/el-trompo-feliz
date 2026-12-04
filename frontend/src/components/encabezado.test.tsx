import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MarcoTienda } from "@/components/encabezado";
import { guardarSesion, type UsuarioSesion } from "@/lib/sesion";

let ruta = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => ruta,
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));
vi.mock("@/components/contador-carrito", () => ({ ContadorCarrito: () => null }));

const token = `x.${btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 }))}.y`;
const entrarComo = (rol: UsuarioSesion["rol"]) =>
  guardarSesion({ token, usuario: { id: 5, nombre: "Rosa Quispe", correo: "", rol } });

const dibujar = () => render(<MarcoTienda><p>Contenido</p></MarcoTienda>);

describe("Cabecera de la tienda", () => {
  afterEach(() => {
    ruta = "/";
  });

  it("se muestra en el catálogo para el visitante", () => {
    dibujar();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Contenido")).toBeInTheDocument();
  });

  it("se muestra a un cliente que entra a «Administración», junto al aviso de «sin acceso»", () => {
    ruta = "/admin/inventario";
    entrarComo("CLIENTE");
    dibujar();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByText("Mi cuenta")).toBeInTheDocument();
  });

  it("no se muestra al administrador en «Administración»: la reemplaza la barra lateral", () => {
    ruta = "/admin/inventario";
    entrarComo("ADMINISTRADOR");
    dibujar();
    expect(screen.queryByRole("banner")).not.toBeInTheDocument();
    expect(screen.getByText("Contenido")).toBeInTheDocument();
  });

  it("se muestra al administrador fuera de «Administración»", () => {
    entrarComo("ADMINISTRADOR");
    dibujar();
    expect(screen.getByRole("banner")).toBeInTheDocument();
  });
});
