import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { VistaAdminCategorias } from "@/components/vista-admin-categorias";
import { llamada, simularApi } from "@/test/respuestas";

vi.mock("@/lib/sesion", async (original) => {
  const sesion = { token: "token-de-prueba", usuario: { id: 1, nombre: "Lucía", correo: "", rol: "ADMINISTRADOR" } };
  return { ...(await original<typeof import("@/lib/sesion")>()), useSesion: () => sesion };
});

const CATEGORIAS = [
  { id: 2, nombre: "Didácticos" },
  { id: 3, nombre: "Peluches" },
];

describe("VistaAdminCategorias (HU-19)", () => {
  it("registra una categoría nueva y la muestra en la lista", async () => {
    const api = simularApi({ estado: 200, cuerpo: CATEGORIAS }, { estado: 201, cuerpo: { id: 9, nombre: "Disfraces" } });
    const usuario = userEvent.setup();
    render(<VistaAdminCategorias />);
    await screen.findByText("2 categorías, por nombre.");

    await usuario.type(screen.getByLabelText("Nueva categoría"), " Disfraces {Enter}");

    expect(await screen.findByText("Categoría registrada: Disfraces")).toBeInTheDocument();
    expect(llamada(api, 1)).toEqual({ ruta: "/categorias", metodo: "POST", cuerpo: { nombre: "Disfraces" } });
    expect(screen.getByRole("button", { name: "Eliminar Disfraces" })).toBeInTheDocument();
  });

  it("si el nombre ya existe, lo dice junto al campo", async () => {
    const mensaje = "Ya existe una categoría con ese nombre";
    simularApi({ estado: 200, cuerpo: CATEGORIAS }, { estado: 409, cuerpo: { message: mensaje, errores: { nombre: mensaje } } });
    const usuario = userEvent.setup();
    render(<VistaAdminCategorias />);
    await screen.findByText("2 categorías, por nombre.");

    await usuario.type(screen.getByLabelText("Nueva categoría"), "peluches{Enter}");

    expect(await screen.findByRole("alert")).toHaveTextContent(mensaje);
    expect(screen.getByLabelText("Nueva categoría")).toHaveValue("peluches");
  });

  it("renombra una categoría con PUT", async () => {
    const api = simularApi({ estado: 200, cuerpo: CATEGORIAS }, { estado: 200, cuerpo: { id: 3, nombre: "Peluches suaves" } });
    const usuario = userEvent.setup();
    render(<VistaAdminCategorias />);

    await usuario.click(await screen.findByRole("button", { name: "Editar Peluches" }));
    const campo = screen.getByLabelText("Nuevo nombre de Peluches");
    await usuario.clear(campo);
    await usuario.type(campo, "Peluches suaves{Enter}");

    expect(await screen.findByText("Nombre guardado: Peluches suaves")).toBeInTheDocument();
    expect(llamada(api, 1)).toEqual({ ruta: "/categorias/3", metodo: "PUT", cuerpo: { nombre: "Peluches suaves" } });
  });

  it("no elimina una categoría con juguetes y muestra cuántos reasignar", async () => {
    const mensaje = "No se puede eliminar: primero reasigna 3 juguetes a otra categoría";
    simularApi({ estado: 200, cuerpo: CATEGORIAS }, { estado: 409, cuerpo: { message: mensaje } });
    const usuario = userEvent.setup();
    render(<VistaAdminCategorias />);

    await usuario.click(await screen.findByRole("button", { name: "Eliminar Peluches" }));
    await usuario.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Eliminar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(`Peluches. ${mensaje}`);
    expect(screen.getByRole("button", { name: "Eliminar Peluches" })).toBeInTheDocument();
  });

  it("elimina una categoría sin juguetes", async () => {
    const api = simularApi({ estado: 200, cuerpo: CATEGORIAS }, { estado: 204 });
    const usuario = userEvent.setup();
    render(<VistaAdminCategorias />);

    await usuario.click(await screen.findByRole("button", { name: "Eliminar Didácticos" }));
    await usuario.click(within(screen.getByRole("alertdialog")).getByRole("button", { name: "Eliminar" }));

    expect(await screen.findByText("Categoría eliminada: Didácticos")).toBeInTheDocument();
    expect(llamada(api, 1)).toMatchObject({ ruta: "/categorias/2", metodo: "DELETE" });
    expect(screen.queryByRole("button", { name: "Eliminar Didácticos" })).not.toBeInTheDocument();
  });
});
