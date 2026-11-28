import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { SoloAdministrador } from '../auth/solo-administrador.decorator.js';
import { CategoriasService } from './categorias.service.js';
import { GuardarCategoriaDto } from './dto/guardar-categoria.dto.js';
import type { Categoria } from './entities/categoria.entity.js';

/** Un id que no es número responde 404, como una categoría que no existe. */
const ID_CATEGORIA = new ParseIntPipe({
  errorHttpStatusCode: HttpStatus.NOT_FOUND,
});

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  /** Lista pública de categorías ({ id, nombre }), ordenada por nombre. */
  @Get()
  listar(): Promise<Categoria[]> {
    return this.categoriasService.listar();
  }

  /** Registra una categoría (HU-19). Solo el administrador: 201. */
  @Post()
  @SoloAdministrador()
  crear(@Body() { nombre }: GuardarCategoriaDto): Promise<Categoria> {
    return this.categoriasService.crear(nombre);
  }

  /** Cambia el nombre de una categoría (HU-19). Solo el administrador. */
  @Put(':id')
  @SoloAdministrador()
  renombrar(
    @Param('id', ID_CATEGORIA) id: number,
    @Body() { nombre }: GuardarCategoriaDto,
  ): Promise<Categoria> {
    return this.categoriasService.renombrar(id, nombre);
  }

  /** Elimina una categoría sin juguetes (HU-19). Solo el administrador: 204 sin contenido. */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @SoloAdministrador()
  eliminar(@Param('id', ID_CATEGORIA) id: number): Promise<void> {
    return this.categoriasService.eliminar(id);
  }
}
