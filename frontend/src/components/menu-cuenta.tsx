"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ContadorCarrito } from "@/components/contador-carrito";
import { cerrarSesion, useSesion } from "@/lib/sesion";

/**
 * Parte derecha del encabezado: con sesión iniciada, «Mis pedidos», el contador del carrito y el nombre del cliente
 * (y «Administración» si la cuenta es de administrador) y «Cerrar sesión» (HU-18); sin sesión, los
 * enlaces para entrar o crear una cuenta.
 */
export function MenuCuenta() {
  const sesion = useSesion();
  const router = useRouter();

  function salir() {
    cerrarSesion();
    router.push("/");
  }

  // Mientras se lee la sesión guardada, se reserva el espacio para que el encabezado no salte.
  if (sesion === undefined) return <span className="h-9" aria-hidden="true" />;

  if (sesion) {
    const primerNombre = sesion.usuario.nombre.split(" ")[0];
    return (
      <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
        {sesion.usuario.rol === "ADMINISTRADOR" && (
          <Link href="/admin" className="text-sm font-semibold hover:underline">
            Administración
          </Link>
        )}
        <Link href="/pedidos" className="text-sm font-semibold hover:underline">
          Mis pedidos
        </Link>
        <ContadorCarrito token={sesion.token} />
        <p className="text-sm" title={sesion.usuario.nombre}>
          Hola, <span className="font-semibold">{primerNombre}</span>
        </p>
        <button
          type="button"
          onClick={salir}
          className="rounded-full border border-zinc-950/30 px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-zinc-950 hover:text-amber-300"
        >
          Cerrar sesión
        </button>
      </div>
    );
  }

  return (
    <nav aria-label="Cuenta" className="flex items-center gap-4">
      <Link href="/iniciar-sesion" className="text-sm font-semibold hover:underline">
        Iniciar sesión
      </Link>
      <Link
        href="/registro"
        className="rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-amber-300 transition-colors hover:bg-zinc-800"
      >
        Crear cuenta
      </Link>
    </nav>
  );
}
