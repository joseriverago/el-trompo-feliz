import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { imagenJuguete } from "@/lib/imagen-juguete";

interface JugueteSemilla {
  nombre: string;
  imagenUrl: string;
}

// La semilla de la API es la fuente de las URL que imagenJuguete reconoce. Se importa con una ruta
// variable para que TypeScript y `next build` no salgan de la carpeta frontend; Vitest sí la resuelve.
const archivoSemilla = "datos-semilla";
const { JUGUETES_SEMILLA } = (await import(`../../../backend/src/database/semilla/${archivoSemilla}.ts`)) as {
  JUGUETES_SEMILLA: JugueteSemilla[];
};

/** «Trompo de madera clásico» → «trompo-de-madera-clasico», como se nombran las fotos. */
const comoArchivo = (nombre: string) =>
  nombre
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

describe("imagenJuguete: fotos del catálogo", () => {
  it.each(JUGUETES_SEMILLA.map((juguete) => [juguete.nombre, juguete.imagenUrl]))(
    "«%s» de la semilla muestra su propia foto, y el archivo existe",
    (nombre, imagenUrl) => {
      const foto = imagenJuguete(imagenUrl);
      expect(foto).toBe(`/juguetes/${comoArchivo(nombre)}.webp`);
      expect(existsSync(join(process.cwd(), "public", foto))).toBe(true);
    },
  );

  it("cubre los 12 juguetes de la semilla", () => {
    expect(JUGUETES_SEMILLA).toHaveLength(12);
  });

  it("deja igual cualquier otra imagen, como la que registra el administrador", () => {
    const propia = "https://sitio.com/foto.jpg";
    expect(imagenJuguete(propia)).toBe(propia);
    expect(imagenJuguete("https://placehold.co/600x400?text=Cuy")).toBe("https://placehold.co/600x400?text=Cuy");
  });
});
