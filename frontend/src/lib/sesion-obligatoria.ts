import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { rutaIniciarSesion } from "@/lib/rutas";
import { fueCerradaPorElUsuario, useSesion, type Sesion } from "@/lib/sesion";

/**
 * Para las páginas que necesitan sesión (carrito, compra, pago): sin sesión lleva a iniciarla
 * y, al terminar, vuelve a `ruta`. Devuelve la sesión (undefined mientras se lee). Si el usuario
 * cierra la sesión estando en la página, no interviene: «Cerrar sesión» lleva al catálogo (HU-18).
 */
export function useSesionObligatoria(ruta: string): Sesion | null | undefined {
  const router = useRouter();
  const sesion = useSesion();
  const tuvoSesion = useRef(false);
  useEffect(() => {
    if (sesion) tuvoSesion.current = true;
    if (sesion !== null || (tuvoSesion.current && fueCerradaPorElUsuario())) return;
    router.replace(rutaIniciarSesion(ruta));
  }, [sesion, router, ruta]);
  return sesion;
}
