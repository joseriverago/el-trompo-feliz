import { imagenJuguete } from "@/lib/imagen-juguete";
import Link from "next/link";
import { BotonAgregarCarrito } from "@/components/boton-agregar-carrito";
import { formatearEdad, formatearPrecio, type JugueteCatalogo } from "@/lib/juguetes";

export function TarjetaJuguete({ juguete }: { juguete: JugueteCatalogo }) {
  return (
    <article className="tarjeta-juguete relative flex flex-col overflow-hidden">
      <div className="relative aspect-[8/7] bg-zinc-100 dark:bg-zinc-800">
        {/* <img> y no next/image: el administrador puede registrar imágenes de cualquier sitio. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagenJuguete(juguete.imagenUrl)}
          alt={juguete.nombre}
          loading="lazy"
          className={`h-full w-full object-cover ${juguete.agotado ? "opacity-60 grayscale" : ""}`}
        />
        {juguete.agotado && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            Agotado
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {/* HU-01, criterio 1: la tarjeta muestra imagen, nombre, precio, categoría y edad recomendada. */}
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">{juguete.categoria.nombre}</p>
        <h2 className="text-lg font-bold leading-snug">
          {/* El enlace cubre toda la tarjeta (after:inset-0): un clic en cualquier parte abre el detalle. */}
          <Link
            href={`/juguetes/${juguete.id}`}
            className="after:absolute after:inset-0 after:content-[''] hover:underline"
          >
            {juguete.nombre}
          </Link>
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {formatearEdad(juguete.edadMinima, juguete.edadMaxima)}
        </p>
        <div className="mt-auto flex flex-col gap-3 pt-3">
          <p className="text-2xl font-extrabold">{formatearPrecio(juguete.precio)}</p>
          {juguete.agotado ? (
            <p className="flex h-10 items-center justify-center rounded-full bg-zinc-100 text-sm text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              Sin unidades por ahora
            </p>
          ) : (
            // relative z-10: el botón queda por encima del enlace que cubre la tarjeta.
            <BotonAgregarCarrito compacto jugueteId={juguete.id} className="relative z-10 w-full" />
          )}
        </div>
      </div>
    </article>
  );
}
