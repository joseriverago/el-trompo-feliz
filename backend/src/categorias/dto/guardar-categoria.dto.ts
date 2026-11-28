import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

/** Cuerpo de POST /categorias y PUT /categorias/:id (HU-19, CU-13 Gestionar categorías). */
export class GuardarCategoriaDto {
  @MaxLength(60, { message: 'El nombre puede tener hasta 60 caracteres' })
  @IsString({ message: 'El nombre debe ser un texto' })
  @IsNotEmpty({ message: 'Ingresa el nombre de la categoría' })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  nombre: string;
}
