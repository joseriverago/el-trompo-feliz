"use client";

import { Marca } from "@/components/marca";
import { MenuCuenta } from "@/components/menu-cuenta";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MENSAJE_SIN_ACCESO } from "@/lib/admin-juguetes";
import { BOTON_PRINCIPAL } from "@/lib/estilos";
import { useSesionObligatoria } from "@/lib/sesion-obligatoria";

/** Mismo ancho y márgenes que las páginas de la tienda (por ejemplo, el catálogo). */
const MARGENES_TIENDA = "mx-auto w-full max-w-6xl px-4 py-10 sm:px-6";

/** Secciones de «Administración»; cada historia agrega la suya. */
const SECCIONES = [
  { ruta: "/admin/juguetes", nombre: "Juguetes", dibujo: "M12 2 3 7v10l9 5 9-5V7Z M3 7l9 5 9-5 M12 12v10" },
  { ruta: "/admin/categorias", nombre: "Categorías", dibujo: "M3 3h8l10 10-8 8L3 11Z M7 7h1" },
  { ruta: "/admin/inventario", nombre: "Inventario", dibujo: "m12 2 9 5-9 5-9-5Z M3 12l9 5 9-5 M3 17l9 5 9-5" },
  { ruta: "/admin/pedidos", nombre: "Pedidos", dibujo: "M2 3h3l3 12h11l3-9H6 M8 20h2 M17 20h2" },
];

function NavegacionAdministracion() {
  const ruta = usePathname();
  return (
    <aside className="lateral-admin">
      <Marca inversa />
      <nav aria-label="Secciones de administración">
        {SECCIONES.map(({ ruta: destino, nombre, dibujo }) => (
          <Link key={destino} href={destino}
            aria-current={ruta === destino || ruta.startsWith(destino + "/") ? "page" : undefined}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
              <path d={dibujo} />
            </svg>
            {nombre}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

/**
 * Páginas de «Administración» (HU-12 a HU-15, HU-19, HU-20). Sin sesión lleva a iniciarla y vuelve;
 * con una cuenta de cliente muestra «Tu cuenta no tiene acceso a la administración» y no llama a la
 * API (HU-12, criterio 5). La API también lo exige: sus rutas de administración responden 403.
 */
export function ZonaAdministracion({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  const sesion = useSesionObligatoria(ruta);

  // Sin la barra lateral, estos avisos van con los mismos márgenes que las páginas de la tienda.
  if (!sesion) {
    return (
      <div className={MARGENES_TIENDA}>
        <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
          Verificando tu cuenta…
        </p>
      </div>
    );
  }

  if (sesion.usuario.rol !== "ADMINISTRADOR") {
    return (
      <div className={MARGENES_TIENDA}>
        <div role="alert" className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-zinc-300 px-6 py-14 text-center dark:border-zinc-700">
          <p className="text-xl font-semibold">{MENSAJE_SIN_ACCESO}</p>
          <p className="max-w-md text-zinc-600 dark:text-zinc-400">
            Esta sección es solo para el personal de la tienda. Si necesitas ayuda con un pedido, revisa «Mis pedidos».
          </p>
          <Link href="/" className={BOTON_PRINCIPAL}>
            Ver el catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="estructura-admin">
      <NavegacionAdministracion />
      <div className="contenido-admin"><div className="cuenta-admin"><MenuCuenta key={ruta} /></div>{children}</div>
    </div>
  );
}
