import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MenuCuenta } from "@/components/menu-cuenta";
import { guardarSesion } from "@/lib/sesion";
import { useSesionObligatoria } from "@/lib/sesion-obligatoria";

const router = { push: vi.fn(), replace: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));
vi.mock("@/components/contador-carrito", () => ({ ContadorCarrito: () => null }));

const token = `x.${btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 }))}.y`;
const entrar = () =>
  guardarSesion({ token, usuario: { id: 5, nombre: "Rosa Quispe", correo: "", rol: "CLIENTE" } });

function PaginaProtegida() {
  useSesionObligatoria("/pedidos");
  return null;
}

describe("Cerrar sesión (HU-18)", () => {
  afterEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("termina la sesión y lleva al catálogo como visitante, sin pasar por «Iniciar sesión»", async () => {
    entrar();
    const usuario = userEvent.setup();
    render(
      <>
        <MenuCuenta />
        <PaginaProtegida />
      </>,
    );

    await usuario.click(screen.getByText("Mi cuenta"));
    await usuario.click(screen.getByRole("button", { name: "Cerrar sesión" }));

    expect(localStorage.getItem("trompo-feliz.sesion")).toBeNull();
    expect(router.push).toHaveBeenCalledWith("/");
    expect(router.replace).not.toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "Iniciar sesión" })).toBeInTheDocument();
  });

  it("después, entrar a una página protegida lleva a iniciar sesión", async () => {
    entrar();
    const usuario = userEvent.setup();
    render(<MenuCuenta />);
    await usuario.click(screen.getByText("Mi cuenta"));
    await usuario.click(screen.getByRole("button", { name: "Cerrar sesión" }));

    render(<PaginaProtegida />);

    expect(router.replace).toHaveBeenCalledWith("/iniciar-sesion?volver=%2Fpedidos");
  });
});
