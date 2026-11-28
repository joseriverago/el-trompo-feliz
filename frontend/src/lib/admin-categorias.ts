import { cabecerasAdmin } from "@/lib/admin-juguetes";
import { API_URL } from "@/lib/api";
import type { Categoria } from "@/lib/categorias";

/** Las mismas reglas que valida la API. Devuelve el mensaje o null. */
export function validarCategoria(nombre: string): string | null {
  const valor = nombre.trim();
  if (!valor) return "Ingresa el nombre de la categoría";
  if (valor.length > 60) return "El nombre puede tener hasta 60 caracteres";
  return null;
}

export type ResultadoCategoria =
  | { tipo: "listo"; categoria: Categoria }
  /** 400 o 409: por ejemplo, «Ya existe una categoría con ese nombre». */
  | { tipo: "rechazado"; mensaje: string }
  | { tipo: "no-encontrado" }
  | { tipo: "sin-permiso" }
  | { tipo: "sesion-vencida" };

async function motivo(respuesta: Response): Promise<string> {
  const cuerpo = (await respuesta.json().catch(() => ({}))) as { message?: string; errores?: { nombre?: string } };
  return cuerpo.errores?.nombre ?? cuerpo.message ?? "No se pudo guardar la categoría";
}

/** POST /categorias (sin `id`) o PUT /categorias/:id (con `id`): registra o renombra (HU-19). */
export async function guardarCategoria(token: string, nombre: string, id?: number): Promise<ResultadoCategoria> {
  const respuesta = await fetch(id === undefined ? `${API_URL}/categorias` : `${API_URL}/categorias/${id}`, {
    method: id === undefined ? "POST" : "PUT",
    headers: cabecerasAdmin(token),
    body: JSON.stringify({ nombre: nombre.trim() }),
  });
  if (respuesta.ok) return { tipo: "listo", categoria: (await respuesta.json()) as Categoria };
  if (respuesta.status === 401) return { tipo: "sesion-vencida" };
  if (respuesta.status === 403) return { tipo: "sin-permiso" };
  if (respuesta.status === 404) return { tipo: "no-encontrado" };
  if (respuesta.status === 400 || respuesta.status === 409) {
    return { tipo: "rechazado", mensaje: await motivo(respuesta) };
  }
  throw new Error(`La API respondió ${respuesta.status}`);
}

export type ResultadoEliminarCategoria =
  | { tipo: "listo" }
  /** 409: todavía tiene juguetes; el mensaje dice cuántos reasignar. */
  | { tipo: "rechazado"; mensaje: string }
  | { tipo: "no-encontrado" }
  | { tipo: "sin-permiso" }
  | { tipo: "sesion-vencida" };

/** DELETE /categorias/:id: elimina una categoría sin juguetes (HU-19). */
export async function eliminarCategoria(token: string, id: number): Promise<ResultadoEliminarCategoria> {
  const respuesta = await fetch(`${API_URL}/categorias/${id}`, { method: "DELETE", headers: cabecerasAdmin(token) });
  if (respuesta.ok) return { tipo: "listo" };
  if (respuesta.status === 401) return { tipo: "sesion-vencida" };
  if (respuesta.status === 403) return { tipo: "sin-permiso" };
  if (respuesta.status === 404) return { tipo: "no-encontrado" };
  if (respuesta.status === 409) return { tipo: "rechazado", mensaje: await motivo(respuesta) };
  throw new Error(`La API respondió ${respuesta.status}`);
}
