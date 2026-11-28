import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { normalizarTexto } from '../comun/texto.js';
import {
  esViolacionLlaveForanea,
  esViolacionUnica,
} from '../database/errores.js';
import { ID_MAXIMO } from '../database/limites.js';
import { Juguete } from '../juguetes/entities/juguete.entity.js';
import { Categoria } from './entities/categoria.entity.js';

export const CATEGORIA_NO_ENCONTRADA = 'Categoría no encontrada';
export const CATEGORIA_REPETIDA = 'Ya existe una categoría con ese nombre';

/** Orden alfabético en español, igual que el catálogo: «Ábaco» junto a «Arte», no después de la «Z». */
const ORDEN_ALFABETICO = new Intl.Collator('es', { sensitivity: 'base' });

/** Por qué no se puede eliminar una categoría que todavía tiene juguetes (HU-19, criterio 4). */
export function mensajeCategoriaEnUso(
  aLaVenta: number,
  retirados: number,
): string {
  const juguetes = (cantidad: number) =>
    cantidad === 1 ? '1 juguete' : `${cantidad} juguetes`;
  if (aLaVenta > 0) {
    return `No se puede eliminar: primero reasigna ${juguetes(aLaVenta)} a otra categoría`;
  }
  const enPedidos =
    retirados === 1
      ? 'la conserva 1 juguete retirado'
      : `la conservan ${retirados} juguetes retirados`;
  return `No se puede eliminar: ${enPedidos} del catálogo, por los pedidos anteriores`;
}

/** 409 con el mensaje junto al campo, para el formulario de categorías. */
function nombreRepetido(): ConflictException {
  return new ConflictException({
    statusCode: 409,
    message: CATEGORIA_REPETIDA,
    errores: { nombre: CATEGORIA_REPETIDA },
  });
}

function noEncontrada(): NotFoundException {
  return new NotFoundException({
    statusCode: 404,
    message: CATEGORIA_NO_ENCONTRADA,
  });
}

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categorias: Repository<Categoria>,
    @InjectRepository(Juguete)
    private readonly juguetes: Repository<Juguete>,
  ) {}

  /**
   * ICatalogo: las categorías ordenadas por nombre. Las usan el formulario de juguetes
   * (HU-12) y el filtro del catálogo (HU-17).
   */
  async listar(): Promise<Categoria[]> {
    const categorias = await this.categorias.find();
    return categorias.sort((a, b) =>
      ORDEN_ALFABETICO.compare(a.nombre, b.nombre),
    );
  }

  /** IAdminCatalogo: registra una categoría con un nombre que no exista (HU-19). */
  async crear(nombre: string): Promise<Categoria> {
    await this.exigirNombreLibre(nombre);
    return this.guardar(this.categorias.create({ nombre }));
  }

  /** IAdminCatalogo: cambia el nombre; sus juguetes muestran el nombre nuevo (HU-19). */
  async renombrar(id: number, nombre: string): Promise<Categoria> {
    const categoria = await this.buscar(id);
    await this.exigirNombreLibre(nombre, id);
    categoria.nombre = nombre;
    return this.guardar(categoria);
  }

  /** IAdminCatalogo: elimina una categoría sin juguetes; si los tiene, 409 con cuántos son. */
  async eliminar(id: number): Promise<void> {
    await this.buscar(id);
    await this.exigirSinJuguetes(id);
    try {
      await this.categorias.delete({ id });
    } catch (error) {
      // Alguien le asignó un juguete justo ahora: la llave foránea lo impidió.
      if (esViolacionLlaveForanea(error)) await this.exigirSinJuguetes(id);
      throw error;
    }
  }

  private async buscar(id: number): Promise<Categoria> {
    const categoria =
      id > 0 && id <= ID_MAXIMO
        ? await this.categorias.findOneBy({ id })
        : null;
    if (!categoria) throw noEncontrada();
    return categoria;
  }

  /** No distingue mayúsculas ni tildes: «peluches» repite «Peluches». */
  private async exigirNombreLibre(nombre: string, propia?: number) {
    const buscado = normalizarTexto(nombre);
    const categorias = await this.categorias.find();
    if (
      categorias.some(
        (otra) =>
          otra.id !== propia && normalizarTexto(otra.nombre) === buscado,
      )
    ) {
      throw nombreRepetido();
    }
  }

  private async exigirSinJuguetes(categoriaId: number) {
    const total = await this.juguetes.countBy({ categoriaId });
    if (total === 0) return;
    const aLaVenta = await this.juguetes.countBy({
      categoriaId,
      activo: true,
    });
    throw new ConflictException({
      statusCode: 409,
      message: mensajeCategoriaEnUso(aLaVenta, total - aLaVenta),
    });
  }

  private async guardar(categoria: Categoria): Promise<Categoria> {
    try {
      return await this.categorias.save(categoria);
    } catch (error) {
      if (esViolacionUnica(error)) throw nombreRepetido();
      throw error;
    }
  }
}
