import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Juguete } from '../juguetes/entities/juguete.entity.js';
import {
  CATEGORIA_NO_ENCONTRADA,
  CATEGORIA_REPETIDA,
  CategoriasService,
  mensajeCategoriaEnUso,
} from './categorias.service.js';
import { Categoria } from './entities/categoria.entity.js';

const errorDeBase = (code: string) =>
  Object.assign(new Error('base de datos'), { driverError: { code } });

describe('CategoriasService', () => {
  let servicio: CategoriasService;
  const repositorio = {
    find: vi.fn(),
    findOneBy: vi.fn(),
    create: vi.fn(),
    save: vi.fn(),
    delete: vi.fn(),
  };
  const juguetes = { countBy: vi.fn() };

  beforeEach(async () => {
    vi.resetAllMocks();
    repositorio.find.mockResolvedValue([
      { id: 2, nombre: 'Didácticos' },
      { id: 3, nombre: 'Peluches' },
    ]);
    repositorio.findOneBy.mockResolvedValue({ id: 3, nombre: 'Peluches' });
    repositorio.create.mockImplementation((datos: object) => datos);
    repositorio.save.mockImplementation((datos: object) =>
      Promise.resolve({ id: 7, ...datos }),
    );
    juguetes.countBy.mockResolvedValue(0);
    const modulo: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriasService,
        { provide: getRepositoryToken(Categoria), useValue: repositorio },
        { provide: getRepositoryToken(Juguete), useValue: juguetes },
      ],
    }).compile();
    servicio = modulo.get(CategoriasService);
  });

  it('lista las categorías por nombre según el alfabeto español', async () => {
    repositorio.find.mockResolvedValue([
      { id: 3, nombre: 'Peluches' },
      { id: 5, nombre: 'Ñandú y animales' },
      { id: 1, nombre: 'Árbol de juegos' },
      { id: 2, nombre: 'Didácticos' },
    ]);

    const categorias = await servicio.listar();

    expect(categorias.map((categoria) => categoria.nombre)).toEqual([
      'Árbol de juegos',
      'Didácticos',
      'Ñandú y animales',
      'Peluches',
    ]);
  });

  it('registra una categoría con un nombre nuevo', async () => {
    await expect(servicio.crear('Disfraces')).resolves.toEqual({
      id: 7,
      nombre: 'Disfraces',
    });
  });

  it.each(['Peluches', 'PELUCHES', 'didacticos'])(
    'no registra «%s», que ya existe',
    async (nombre) => {
      await expect(servicio.crear(nombre)).rejects.toThrow(CATEGORIA_REPETIDA);
      expect(repositorio.save).not.toHaveBeenCalled();
    },
  );

  it('si dos registros llegan a la vez, la restricción única responde 409', async () => {
    repositorio.save.mockRejectedValue(errorDeBase('23505'));

    await expect(servicio.crear('Disfraces')).rejects.toThrow(
      ConflictException,
    );
  });

  it('renombra una categoría, incluso si solo cambian sus mayúsculas', async () => {
    await servicio.renombrar(3, 'PELUCHES');

    expect(repositorio.save).toHaveBeenCalledWith({
      id: 3,
      nombre: 'PELUCHES',
    });
  });

  it('no renombra con el nombre de otra categoría', async () => {
    await expect(servicio.renombrar(3, 'Didácticos')).rejects.toThrow(
      CATEGORIA_REPETIDA,
    );
  });

  it('elimina una categoría sin juguetes', async () => {
    await servicio.eliminar(3);

    expect(repositorio.delete).toHaveBeenCalledWith({ id: 3 });
  });

  it('no elimina una categoría con juguetes e indica cuántos reasignar', async () => {
    juguetes.countBy.mockResolvedValueOnce(4).mockResolvedValueOnce(3);

    await expect(servicio.eliminar(3)).rejects.toThrow(
      'No se puede eliminar: primero reasigna 3 juguetes a otra categoría',
    );
    expect(repositorio.delete).not.toHaveBeenCalled();
  });

  it('explica el caso en que solo quedan juguetes retirados del catálogo', () => {
    expect(mensajeCategoriaEnUso(0, 1)).toBe(
      'No se puede eliminar: la conserva 1 juguete retirado del catálogo, por los pedidos anteriores',
    );
    expect(mensajeCategoriaEnUso(0, 2)).toContain(
      'la conservan 2 juguetes retirados',
    );
  });

  it.each([99, 0, 3_000_000_000])(
    'responde 404 al eliminar la categoría %s',
    async (id) => {
      repositorio.findOneBy.mockResolvedValue(null);

      await expect(servicio.eliminar(id)).rejects.toThrow(
        new NotFoundException(CATEGORIA_NO_ENCONTRADA).message,
      );
    },
  );
});
