"use client";

import { useContext, useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { EspacioBusqueda } from "@/components/encabezado";
import { clasesCampo } from "@/components/campo-formulario";
import { obtenerCategorias, type Categoria } from "@/lib/categorias";
import { BOTON_PRINCIPAL } from "@/lib/estilos";
import { RANGOS_EDAD, validarPrecios, type ErroresPrecio, type FiltrosCatalogo } from "@/lib/filtros-catalogo";

const VACIOS = { nombre: "", categoriaId: "", edad: "", precioMin: "", precioMax: "" };

const CAMPO = "flex flex-col gap-1 text-sm font-medium";

/**
 * Búsqueda por nombre (HU-16) y filtros por categoría, edad y precio (HU-17). Todo se aplica a la
 * vez; «Limpiar filtros» vuelve al catálogo completo.
 */
interface Props {
  onBuscar: (filtros: FiltrosCatalogo) => void;
  hayFiltros: boolean;
}

export function BuscadorCatalogo({ onBuscar, hayFiltros }: Props) {
  const espacio = useContext(EspacioBusqueda);
  const [valores, setValores] = useState(VACIOS);
  const [errores, setErrores] = useState<ErroresPrecio>({});
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    const controlador = new AbortController();
    // Si las categorías no cargan, se puede seguir buscando por los demás campos.
    obtenerCategorias(controlador.signal)
      .then(setCategorias)
      .catch(() => {});
    return () => controlador.abort();
  }, []);

  function cambiar(campo: keyof typeof VACIOS, valor: string) {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }));
    if (campo === "precioMin" || campo === "precioMax") setErrores({});
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const { errores: nuevos, precioMin, precioMax } = validarPrecios(valores.precioMin, valores.precioMax);
    setErrores(nuevos);
    const primero = nuevos.precioMin ? "precioMin" : nuevos.precioMax ? "precioMax" : null;
    if (primero) {
      const campo = document.getElementById(primero);
      campo?.closest("details")?.setAttribute("open", "");
      campo?.focus();
      return;
    }
    onBuscar({ nombre: valores.nombre, categoriaId: valores.categoriaId, edad: valores.edad, precioMin, precioMax });
  }

  function limpiar() {
    setValores(VACIOS);
    setErrores({});
    onBuscar({});
  }

  const precio = (campo: "precioMin" | "precioMax", etiqueta: string) => (
    <label className={CAMPO}>
      {etiqueta}
      <input
        id={campo}
        inputMode="decimal"
        value={valores[campo]}
        onChange={(evento) => cambiar(campo, evento.target.value)}
        aria-invalid={errores[campo] ? true : undefined}
        aria-describedby={errores[campo] ? `${campo}-error` : undefined}
        className={`h-11 w-32 ${clasesCampo(errores[campo])}`}
      />
    </label>
  );

  const mostrarAcciones = hayFiltros || Object.values(valores).some(Boolean);
  const busqueda = (
    <div className="buscar-juguetes">
      <button form="filtros-catalogo" type="submit" aria-label="Buscar">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
        </svg>
      </button>
      <input form="filtros-catalogo" type="search" aria-label="Buscar juguetes por nombre"
        value={valores.nombre} maxLength={120} placeholder="Buscar juguetes"
        onChange={(evento) => cambiar("nombre", evento.target.value)} />
    </div>
  );

  return (
    <form id="filtros-catalogo" role="search" noValidate onSubmit={enviar}>
      {espacio ? createPortal(busqueda, espacio) : busqueda}
      <fieldset className="flex flex-wrap items-end gap-3">
        <legend className="sr-only">Filtros del catálogo</legend>
        <label className="filtro-select">
          <span className="sr-only">Categoría</span>
          <select
            value={valores.categoriaId}
            onChange={(evento) => cambiar("categoriaId", evento.target.value)}
            className={`h-11 ${clasesCampo(undefined)}`}
          >
            <option value="">Categoría</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>
                {categoria.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="filtro-select">
          <span className="sr-only">Edad</span>
          <select
            value={valores.edad}
            onChange={(evento) => cambiar("edad", evento.target.value)}
            className={`h-11 ${clasesCampo(undefined)}`}
          >
            <option value="">Edad</option>
            {RANGOS_EDAD.map((rango) => (
              <option key={rango.valor} value={rango.valor}>
                {rango.nombre}
              </option>
            ))}
          </select>
        </label>
        <details className="filtro-precio">
          <summary>Precio</summary>
          <div className="rango-precio">
            {precio("precioMin", "Precio mínimo (S/)")}
            {precio("precioMax", "Precio máximo (S/)")}
          </div>
        </details>
        {mostrarAcciones && (
          <>
            <button type="submit" className={`h-11 ${BOTON_PRINCIPAL}`}>
              Aplicar filtros
            </button>
            <button
              type="button"
              onClick={limpiar}
              className="h-11 rounded-full border border-zinc-300 px-5 text-sm font-semibold transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              Limpiar filtros
            </button>
          </>
        )}
      </fieldset>

      {(["precioMin", "precioMax"] as const).map(
        (campo) =>
          errores[campo] && (
            <p key={campo} id={`${campo}-error`} role="alert" className="text-sm text-red-600 dark:text-red-400">
              {errores[campo]}
            </p>
          ),
      )}
    </form>
  );
}
