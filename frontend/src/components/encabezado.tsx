"use client";

import { createContext, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MenuCuenta } from "@/components/menu-cuenta";
import { Marca } from "@/components/marca";
import { useSesion } from "@/lib/sesion";

export const EspacioBusqueda = createContext<HTMLDivElement | null>(null);

export function MarcoTienda({ children }: { children: ReactNode }) {
  const ruta = usePathname();
  const sesion = useSesion();
  const [espacio, setEspacio] = useState<HTMLDivElement | null>(null);
  // En «Administración» la barra lateral reemplaza a la cabecera, pero solo para el administrador:
  // un cliente que entra ahí sigue viendo la cabecera junto al aviso de «sin acceso». Mientras se lee
  // la sesión (undefined) no se dibuja, para que al administrador no le aparezca y desaparezca.
  const conCabecera =
    !ruta.startsWith("/admin") || (sesion !== undefined && sesion?.usuario.rol !== "ADMINISTRADOR");
  return (
    <EspacioBusqueda.Provider value={espacio}>
      {conCabecera && (
        <header className="cabecera">
          <div className="cabecera-interior">
            <Marca />
            {ruta === "/" && <div ref={setEspacio} className="busqueda-cabecera" />}
            <MenuCuenta key={ruta} />
          </div>
        </header>
      )}
      {children}
    </EspacioBusqueda.Provider>
  );
}
