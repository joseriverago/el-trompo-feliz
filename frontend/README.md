# Frontend: aplicación web de El Trompo Feliz

Aplicación en Next.js (App Router) con Tailwind CSS y TypeScript. Se despliega en Vercel.

`next.config.ts` agrega cabeceras de seguridad a todas las páginas: una política de contenido (CSP) que solo permite scripts del propio sitio y llamadas a la API (`NEXT_PUBLIC_API_URL`), y que impide mostrar la tienda dentro de un iframe; además `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`.

## Comandos

| Comando | Para qué sirve |
|---|---|
| `npm install` | Instala las dependencias |
| `npm run dev` | Levanta la aplicación en modo desarrollo en http://localhost:3000 |
| `npm run build` | Genera la versión de producción |
| `npm start` | Ejecuta la versión de producción |
| `npm run lint` | Revisión de código con ESLint |

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_API_URL` | URL de la API. Si no existe se usa `http://localhost:4000` |

Next.js incrusta las variables `NEXT_PUBLIC_*` al compilar: si se cambia en Vercel, hay que volver a desplegar.

## Despliegue en Vercel

URL de producción: https://el-trompo-feliz-jrivera.vercel.app

Proyecto conectado al repositorio de GitHub. Cada cambio integrado en `main` se publica en producción, y cada pull request genera una vista previa.

| Ajuste | Valor |
|---|---|
| Directorio raíz (*Root Directory*) | `frontend` |
| *Framework Preset* | Next.js (detectado de forma automática) |
| Versión de Node | 24, tomada de `engines` en `package.json` |
| Variable de entorno | `NEXT_PUBLIC_API_URL` con la URL del backend en Render |

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Catálogo de juguetes (HU-01): imagen, nombre, precio en soles, categoría y edad recomendada. Los juguetes sin stock se marcan «Agotado». Un clic en la tarjeta abre el detalle |
| `/juguetes/[id]` | Detalle de un juguete (HU-02): además, descripción y unidades disponibles. Si no existe, muestra «Juguete no encontrado» con un enlace al catálogo |

El catálogo y el detalle se cargan en el navegador desde `GET /juguetes` y `GET /juguetes/:id`. Mientras la API de Render despierta muestra un aviso de carga, y si no responde ofrece el botón «Reintentar».

## Fotos del catálogo

La API guarda en `imagenUrl` las imágenes de muestra de la semilla (placehold.co). La tienda las cambia por las fotos de `public/juguetes` con `imagenJuguete` (`src/lib/imagen-juguete.ts`), que reconoce solo esas 12 URL exactas:

- Cualquier otra imagen (un juguete nuevo, o uno al que el administrador le cambió la URL) se muestra tal cual.
- En «Editar juguete», el campo «Imagen (URL)» sigue mostrando la URL de muestra, porque es la que guarda la base de datos.
- Cada foto se llama como su juguete, sin tildes y con guiones (`trompo-de-madera-clasico.webp`).
- Si cambia la semilla (`backend/src/database/semilla/datos-semilla.ts`), la prueba `src/lib/imagen-juguete.test.ts` falla hasta que se actualice el mapa.
