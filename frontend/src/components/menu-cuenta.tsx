"use client";

import { IconoCarrito } from "@/components/icono-carrito";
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

  return (
    <nav aria-label="Cuenta" className="menu-cuenta">
      <details className="cuenta">
        <summary>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <circle cx="12" cy="7" r="4" /><path d="M3 21v-2a9 6 0 0 1 18 0v2Z" />
          </svg>
          <span>Mi cuenta</span>
        </summary>
        <div className="cuenta-opciones">
          {sesion ? (
            <>
              <strong>{sesion.usuario.nombre}</strong>
              {sesion.usuario.rol === "ADMINISTRADOR" && <Link href="/admin">Administración</Link>}
              <Link href="/pedidos">Mis pedidos</Link>
              <button type="button" onClick={salir}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <Link href="/iniciar-sesion">Iniciar sesión</Link>
              <Link href="/registro">Crear cuenta</Link>
            </>
          )}
        </div>
      </details>
      {sesion ? <ContadorCarrito token={sesion.token} /> : (
        <Link href="/carrito" aria-label="Carrito"><IconoCarrito className="size-6" /><span>Carrito</span></Link>
      )}
    </nav>
  );
}
