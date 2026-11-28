"use client";

import { useEffect, useState, type FormEvent } from "react";
import { clasesCampo } from "@/components/campo-formulario";
import { DialogoConfirmacion } from "@/components/dialogo-confirmacion";
import { eliminarCategoria, guardarCategoria, validarCategoria } from "@/lib/admin-categorias";
import { MENSAJE_SIN_ACCESO } from "@/lib/admin-juguetes";
import { obtenerCategorias, type Categoria } from "@/lib/categorias";
import { BOTON_PRINCIPAL, ENLACE } from "@/lib/estilos";
import { borrarSesion, useSesion } from "@/lib/sesion";

const SIN_CONEXION = "No pudimos conectar con la tienda. Inténtalo de nuevo.";
const ORDEN = new Intl.Collator("es", { sensitivity: "base" });

interface Aviso {
  tipo: "listo" | "error";
  texto: string;
}

interface PropsFormulario {
  idCampo: string;
  etiqueta: string;
  inicial?: string;
  textoBoton: string;
  /** Guarda el nombre; devuelve el mensaje de error o null si se guardó. */
  onGuardar: (nombre: string) => Promise<string | null>;
  onCancelar?: () => void;
}

/** Campo con el nombre de una categoría: sirve para registrar una y para renombrarla. */
function FormularioCategoria({ idCampo, etiqueta, inicial = "", textoBoton, onGuardar, onCancelar }: PropsFormulario) {
  const [nombre, setNombre] = useState(inicial);
  const [error, setError] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    let mensaje = validarCategoria(nombre);
    if (!mensaje) {
      setGuardando(true);
      mensaje = await onGuardar(nombre);
      setGuardando(false);
      if (!mensaje) setNombre(inicial);
    }
    setError(mensaje);
    if (mensaje) document.getElementById(idCampo)?.focus();
  }

  return (
    <form noValidate onSubmit={enviar} className="flex flex-col gap-1">
      <label htmlFor={idCampo} className="text-sm font-medium">
        {etiqueta}
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          id={idCampo}
          value={nombre}
          onChange={(evento) => {
            setNombre(evento.target.value);
            setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${idCampo}-error` : undefined}
          className={`h-11 w-72 max-w-full ${clasesCampo(error ?? undefined)}`}
        />
        <button type="submit" disabled={guardando} className={`h-11 ${BOTON_PRINCIPAL}`}>
          {guardando ? "Guardando…" : textoBoton}
        </button>
        {onCancelar && (
          <button type="button" onClick={onCancelar} className={ENLACE}>
            Cancelar
          </button>
        )}
      </div>
      {error && (
        <p id={`${idCampo}-error`} role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}

/**
 * «Administración > Categorías» (HU-19): registrar, renombrar y eliminar categorías. Una categoría
 * con juguetes no se elimina: la API dice cuántos hay que reasignar.
 */
export function VistaAdminCategorias() {
  const token = useSesion()?.token;
  const [categorias, setCategorias] = useState<Categoria[] | "fallo" | null>(null);
  const [intento, setIntento] = useState(0);
  const [editando, setEditando] = useState<number | null>(null);
  const [porEliminar, setPorEliminar] = useState<Categoria | null>(null);
  const [eliminando, setEliminando] = useState(false);
  const [aviso, setAviso] = useState<Aviso | null>(null);

  useEffect(() => {
    const controlador = new AbortController();
    obtenerCategorias(controlador.signal)
      .then(setCategorias)
      .catch(() => {
        if (!controlador.signal.aborted) setCategorias("fallo");
      });
    return () => controlador.abort();
  }, [intento]);

  function cambiar(cambio: (lista: Categoria[]) => Categoria[]) {
    setCategorias((anteriores) =>
      Array.isArray(anteriores) ? cambio(anteriores).sort((a, b) => ORDEN.compare(a.nombre, b.nombre)) : anteriores,
    );
  }

  async function guardar(nombre: string, id?: number): Promise<string | null> {
    if (!token) return null;
    setAviso(null);
    try {
      const resultado = await guardarCategoria(token, nombre, id);
      if (resultado.tipo === "listo") {
        const { categoria } = resultado;
        cambiar((lista) => [...lista.filter((otra) => otra.id !== categoria.id), categoria]);
        setEditando(null);
        setAviso({
          tipo: "listo",
          texto: id === undefined ? `Categoría registrada: ${categoria.nombre}` : `Nombre guardado: ${categoria.nombre}`,
        });
        return null;
      }
      if (resultado.tipo === "rechazado") return resultado.mensaje;
      if (resultado.tipo === "sin-permiso") return MENSAJE_SIN_ACCESO;
      if (resultado.tipo === "no-encontrado") {
        setIntento((anterior) => anterior + 1);
        return "Esta categoría ya no existe";
      }
      borrarSesion();
      return null;
    } catch {
      return SIN_CONEXION;
    }
  }

  async function confirmarEliminar() {
    if (!porEliminar || !token) return;
    const { id, nombre } = porEliminar;
    setEliminando(true);
    try {
      const resultado = await eliminarCategoria(token, id);
      if (resultado.tipo === "listo" || resultado.tipo === "no-encontrado") {
        cambiar((lista) => lista.filter((otra) => otra.id !== id));
        setAviso({ tipo: "listo", texto: `Categoría eliminada: ${nombre}` });
      } else if (resultado.tipo === "rechazado") {
        setAviso({ tipo: "error", texto: `${nombre}. ${resultado.mensaje}` });
      } else if (resultado.tipo === "sin-permiso") {
        setAviso({ tipo: "error", texto: MENSAJE_SIN_ACCESO });
      } else {
        borrarSesion();
      }
    } catch {
      setAviso({ tipo: "error", texto: SIN_CONEXION });
    }
    setEliminando(false);
    setPorEliminar(null);
  }

  return (
    <section className="mt-6 max-w-3xl">
      <h1 className="text-3xl font-bold tracking-tight">Categorías</h1>
      <p className="mt-1 text-zinc-600 dark:text-zinc-400">
        {Array.isArray(categorias)
          ? `${categorias.length === 1 ? "1 categoría" : `${categorias.length} categorías`}, por nombre.`
          : "Organizan el catálogo de juguetes."}
      </p>

      <div className="mt-6">
        <FormularioCategoria
          idCampo="nueva-categoria"
          etiqueta="Nueva categoría"
          textoBoton="Registrar categoría"
          onGuardar={(nombre) => guardar(nombre)}
        />
      </div>

      {aviso && (
        <p
          role={aviso.tipo === "listo" ? "status" : "alert"}
          className={`mt-5 rounded-lg border px-4 py-3 text-sm ${
            aviso.tipo === "listo"
              ? "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200"
              : "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
          }`}
        >
          {aviso.texto}
        </p>
      )}

      {categorias === null && (
        <p role="status" className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
          Cargando las categorías…
        </p>
      )}

      {categorias === "fallo" && (
        <div role="alert" className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="text-lg font-medium">La tienda no responde en este momento.</p>
          <button
            type="button"
            onClick={() => {
              setCategorias(null);
              setIntento((anterior) => anterior + 1);
            }}
            className={BOTON_PRINCIPAL}
          >
            Reintentar
          </button>
        </div>
      )}

      {Array.isArray(categorias) && (
        <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {categorias.map((categoria) => (
            <li key={categoria.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              {editando === categoria.id ? (
                <FormularioCategoria
                  idCampo={`categoria-${categoria.id}`}
                  etiqueta={`Nuevo nombre de ${categoria.nombre}`}
                  inicial={categoria.nombre}
                  textoBoton="Guardar"
                  onGuardar={(nombre) => guardar(nombre, categoria.id)}
                  onCancelar={() => setEditando(null)}
                />
              ) : (
                <>
                  <span className="font-medium">{categoria.nombre}</span>
                  <span className="flex gap-4 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setAviso(null);
                        setEditando(categoria.id);
                      }}
                      aria-label={`Editar ${categoria.nombre}`}
                      className={ENLACE}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAviso(null);
                        setPorEliminar(categoria);
                      }}
                      aria-label={`Eliminar ${categoria.nombre}`}
                      className="font-medium text-red-600 hover:underline dark:text-red-400"
                    >
                      Eliminar
                    </button>
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {porEliminar && (
        <DialogoConfirmacion
          titulo={`¿Eliminar la categoría «${porEliminar.nombre}»?`}
          textoConfirmar="Eliminar"
          ocupado={eliminando}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setPorEliminar(null)}
        >
          <p>Solo se puede eliminar una categoría sin juguetes.</p>
        </DialogoConfirmacion>
      )}
    </section>
  );
}
