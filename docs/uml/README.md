# Diagramas UML

Fuentes en PlantUML (`.puml`) y en Python (`.py`), y sus imágenes en [`png/`](png/). Cada diagrama usa los mismos nombres que las historias de usuario, los casos de uso y el código.

| # | Diagrama | Modelo | Tarea | Archivos |
|---|---|---|---|---|
| 1 | Casos de uso | Requisitos | ETF-31 | [01a paquetes](png/01a-paquetes-casos-de-uso.png) · [01b Catálogo](png/01b-casos-de-uso-catalogo.png) · [01c Cuentas](png/01c-casos-de-uso-cuentas.png) · [01d Carrito](png/01d-casos-de-uso-carrito.png) · [01e Compra y pedidos](png/01e-casos-de-uso-compra.png) · [01f Administración](png/01f-casos-de-uso-administracion.png) |
| 2 | Clases de análisis (boundary, control, entity) | Análisis | ETF-31 | [02a catálogo y cuentas](png/02a-clases-analisis-catalogo-cuentas.png) · [02b compra](png/02b-clases-analisis-compra.png) · [02c administración](png/02c-clases-analisis-administracion.png) |
| 3 | Paquetes por capas | Análisis | ETF-31 | [03-paquetes](png/03-paquetes.png) |
| 4 | Clases de diseño | Diseño | ETF-32 | [04a dominio](png/04a-clases-diseno-dominio.png) · [04b catálogo y cuentas](png/04b-clases-diseno-catalogo-cuentas.png) · [04c compra](png/04c-clases-diseno-compra.png) |
| 5 | Subsistemas con interfaces | Diseño | ETF-32 | [05a por capas e interfaces provistas](png/05a-subsistemas-interfaces.png) · [05c interfaces requeridas](png/05c-interfaces-requeridas.png) · [05b operaciones](png/05b-subsistemas-operaciones.png) |
| 6 | Secuencia: Agregar producto al carrito, Realizar compra y Gestionar productos | Diseño | ETF-33 | [06a agregar al carrito](png/06a-secuencia-agregar-carrito.png) · [06b realizar compra 1/2](png/06b-secuencia-realizar-compra.png) (generación del pedido) · [06c realizar compra 2/2](png/06c-secuencia-pagar-pedido.png) (pago simulado) · [06d gestionar productos 1/2](png/06d-secuencia-gestionar-productos.png) (registrar y editar) · [06e gestionar productos 2/2](png/06e-secuencia-eliminar-juguete.png) (eliminar) |
| 7 | Modelo de implementación y artefactos | Implementación | ETF-34 | [07a modelo de implementación](png/07a-modelo-implementacion.png) · [07b artefactos](png/07b-artefactos.png) |
| 8 | Despliegue (descriptor) | Despliegue | ETF-34 | [08-despliegue-descriptor](png/08-despliegue-descriptor.png) |
| 9 | Despliegue (instancia) | Despliegue | ETF-34 | [09-despliegue-instancia](png/09-despliegue-instancia.png) |

## Cómo regenerar las imágenes

- Los diagramas `.puml` necesitan Java, [PlantUML](https://plantuml.com/download) (`plantuml.jar`) y [Graphviz](https://graphviz.org/download/). Todos incluyen [`estilo.iuml`](estilo.iuml), con los colores de la tienda.
- 01a, 03, 05a, 05c, 07a, 08 y 09 se dibujan con Python ([`paquetes.py`](paquetes.py), [`subsistemas.py`](subsistemas.py), [`implementacion.py`](implementacion.py) y [`despliegue.py`](despliegue.py), sobre [`dibujo.py`](dibujo.py)), con coordenadas fijas para que todas las relaciones sean líneas rectas que no se cruzan. Necesitan Python 3 con Pillow y las fuentes Arial de Windows.

```powershell
./generar.ps1 -PlantUml C:\ruta\plantuml.jar -Dot C:\ruta\graphviz\bin\dot.exe
```

## Reglas de PlantUML usadas

- Un archivo `.puml` por vista; el nombre del archivo es el mismo que el de `@startuml`, así la imagen se llama igual.
- Todos empiezan con `!include estilo.iuml`: los colores, la fuente y la resolución se cambian en un solo lugar.
- Las clases, operaciones, rutas y mensajes usan los nombres del código; cuando el código cambia, se corrige el diagrama y se regenera su imagen.
- Estereotipos para el rol de cada elemento: `<<boundary>>`, `<<control>>` y `<<entity>>` en el análisis; `<<controller>>`, `<<service>>`, `<<guard>>` y `<<dto>>` en el diseño.
- Las leyendas (`legend`) explican las decisiones que no se ven en las flechas.
- Ningún diagrama contiene contraseñas, tokens ni cadenas de conexión: solo nombres de variables.
- **Distribución**, para que salga bien al primer intento:
  - ninguna imagen pasa de 4096 px, porque PlantUML la corta: una secuencia larga se divide en dos vistas (06b y 06c, 06d y 06e);
  - sin multiplicidades en las aristas entre nodos anidados, porque se montan sobre los rótulos;
  - líneas rectas, sin curvas: `estilo.iuml` fija `skinparam linetype ortho` (segmentos horizontales y verticales); 01c usa `polyline` porque con `ortho` la generalización y la asociación del Visitante se superponen, y 01d, 01e y 01f usan el trazado por defecto (`splines`), que en esos diagramas se lee mejor;
  - los diagramas en los que PlantUML cruzaba o enredaba las líneas (paquetes, subsistemas, implementación y despliegue) se dibujan con Python;
  - fuente Arial: con Java 8, PlantUML dibuja Segoe UI siempre en negrita, y tampoco está disponible el motor ELK.

## 1. Casos de uso

Un diagrama de paquetes y un diagrama por dominio. Los paquetes tienen los mismos nombres que los paquetes de análisis.

![Casos de uso: paquetes](png/01a-paquetes-casos-de-uso.png)

![Casos de uso: Catálogo](png/01b-casos-de-uso-catalogo.png)

![Casos de uso: Cuentas](png/01c-casos-de-uso-cuentas.png)

![Casos de uso: Carrito](png/01d-casos-de-uso-carrito.png)

![Casos de uso: Compra y pedidos](png/01e-casos-de-uso-compra.png)

![Casos de uso: Administración](png/01f-casos-de-uso-administracion.png)

- **Actores.** El Visitante navega sin cuenta. El Cliente es un Visitante que inició sesión, así que hereda sus casos de uso. El Administrador gestiona el catálogo y los pedidos.
- **Asociaciones sin flecha.** El actor participa en el caso de uso; las flechas solo marcan «include» y «extend».
- **Trazabilidad.** Cada caso de uso indica las historias de usuario que lo implementan (HU-01 … HU-20), igual que el [product backlog](../scrum/product-backlog.md).
- **«extend».** Ver el detalle (CU-02) y buscar o filtrar (CU-03) son opcionales a partir del catálogo (CU-01).
- **«include».** Realizar compra (CU-09) siempre incluye el pago simulado (CU-10). Los casos de uso que exigen sesión (CU-07, CU-08, CU-09, CU-11 y CU-12 a CU-15) incluyen CU-05 Iniciar sesión, de Cuentas; por eso Carrito, Compra y pedidos y Administración importan el paquete Cuentas.

## 2. Clases de análisis

Se dividen en tres vistas para que cada una se lea bien. **B** = frontera (pantalla), **C** = control (lógica del caso de uso), **E** = entidad (dato que se guarda).

![Clases de análisis: catálogo y cuentas](png/02a-clases-analisis-catalogo-cuentas.png)

![Clases de análisis: carrito, compra y pago](png/02b-clases-analisis-compra.png)

![Clases de análisis: administración](png/02c-clases-analisis-administracion.png)

- Cada pantalla habla con un solo control, y las entidades no conocen a las pantallas.
- El carrito se guarda en la base de datos, así que el cliente lo encuentra igual cuando vuelve a entrar.
- DetallePedido copia el nombre y el precio del juguete, por eso un pedido no cambia si después cambia el catálogo. Por la misma razón, «eliminar» un juguete solo lo desactiva.
- Un pedido puede tener varios intentos de pago, pero solo uno aprobado. Al aprobarse el pago se descuenta el stock en la misma operación, y el pedido solo avanza: Pendiente → Pagado → Enviado → Entregado.

## 3. Paquetes

![Paquetes](png/03-paquetes.png)

- Cada paquete agrupa las pantallas, el control y las entidades de un área del negocio. Se ordenan en dos capas: la específica de la aplicación (Administración, Pagos, Pedidos y Carrito) y la de dominio del negocio (Catálogo y Usuarios).
- **Visibilidad.** `+` marca las clases que usan otros paquetes y `−` las que solo usa su paquete: las fronteras y los controles son privados.
- **Cada dependencia dice qué usa.** «import» es transitivo: Pedidos importa Carrito y, con él, ve Juguete y Cliente. «access» no lo es: Pagos y Administración usan las clases públicas de Pedidos sin volverlas visibles para otros paquetes.
- Las dependencias van en un solo sentido, sin ciclos. Catálogo y Usuarios son la base y no dependen de ningún otro paquete.
- Cada paquete corresponde a un módulo del backend NestJS y a una carpeta de páginas del frontend (ver la tabla siguiente).

## Trazabilidad del análisis al código

| Paquete | Casos de uso | Controles de análisis | Módulo del backend | Páginas del frontend |
|---|---|---|---|---|
| Catálogo | CU-01, CU-02, CU-03 | ControlCatalogo | `backend/src/juguetes`, `categorias` | `/` (con búsqueda y filtros), `/juguetes/[id]` |
| Usuarios | CU-04, CU-05, CU-06 | ControlCuentas | `backend/src/usuarios`, `auth` | `/registro`, `/iniciar-sesion` y «Cerrar sesión» en el encabezado |
| Carrito | CU-07, CU-08 | ControlCarrito | `backend/src/carrito` | botón «Agregar al carrito», contador y `/carrito` |
| Pedidos | CU-09, CU-11 | ControlPedidos | `backend/src/pedidos` | `/comprar`, `/pedidos`, `/pedidos/[numero]` |
| Pagos | CU-10 | ControlPago | `backend/src/pagos` | `/pedidos/[numero]/pago` |
| Administración | CU-12 … CU-15 | ControlAdminCatalogo, ControlAdminPedidos | rutas protegidas para el rol ADMINISTRADOR en `juguetes`, `categorias` y `pedidos` | `/admin/juguetes`, `/admin/categorias`, `/admin/inventario`, `/admin/pedidos` |

## 4. Clases de diseño

Tres vistas: el modelo de dominio (entidades de TypeORM) y los controllers y services de NestJS que lo usan. Llevan tipos de TypeScript, visibilidad (`+` pública, `-` privada) y multiplicidades.

![Clases de diseño: modelo de dominio](png/04a-clases-diseno-dominio.png)

![Clases de diseño: catálogo, cuentas y seguridad](png/04b-clases-diseno-catalogo-cuentas.png)

![Clases de diseño: carrito, pedidos y pago](png/04c-clases-diseno-compra.png)

- **Usuario con rol.** Cliente y Administrador del análisis se diseñan como un solo `Usuario` con el atributo `rol` (enum `Rol`), igual que en el código. Comparten el registro y el inicio de sesión.
- **Controller + service.** Cada módulo de NestJS tiene un controller, que expone las rutas HTTP, y un service, que aplica las reglas del negocio usando el `Repository` de TypeORM.
- **Seguridad.** `JwtAuthGuard` identifica al usuario a partir del JWT, y `RolesGuard` deja pasar solo al rol ADMINISTRADOR. El `usuarioId` siempre sale del token, nunca del cuerpo de la petición.
- **Pago en una transacción.** `PagosService.pagar()` revisa la tarjeta y el pedido; si se aprueba, marca el pedido como Pagado (`PedidosService.marcarPagado`), descuenta el stock (`JuguetesService.descontarStock`) y guarda el `Pago` en una sola transacción. Si algo falla, no se guarda nada.
- **Implementado.** Con la release v2.0, todas las clases y operaciones de las tres vistas están en el código con los mismos nombres.
- **El hash no sale de la base de datos.** La columna `contrasena_hash` tiene `select: false`: solo `UsuariosService.buscarConContrasena` la lee, y solo para el inicio de sesión.

## 5. Subsistemas con interfaces

Tres vistas: los subsistemas por capas con sus interfaces provistas (05a), lo que cada subsistema del backend requiere de los demás (05c) y las operaciones de cada interfaz (05b).

![Subsistemas por capas con sus interfaces provistas](png/05a-subsistemas-interfaces.png)

![Interfaces requeridas entre los subsistemas](png/05c-interfaces-requeridas.png)

![Operaciones de cada interfaz](png/05b-subsistemas-operaciones.png)

- **Capas.** Presentación (Frontend web), lógica de negocio (los cinco subsistemas del backend) y utilidad (bibliotecas de terceros: next, @nestjs/core, validación, typeorm y seguridad).
- **Interfaces públicas** (05a): el frontend las usa por HTTP/JSON y nunca accede a la base de datos. **Interfaces internas** (05c): `IInventario` y `ISesion`, además de `ICarrito` e `IPedidos`, que también son públicas.
- **Cada flecha de 05c dice qué operaciones llama**, con los nombres de 05b: Pagos llama `obtenerPedido`, `marcarPagado`, `descontarStock` y `verificarToken`; Pedidos, `obtenerCarrito`, `vaciar`, `verificarStock` y `verificarToken`; Carrito, `verificarStock` y `verificarToken`; Catálogo, `verificarToken` en las rutas de administración.
- **`IInventario`** es la única puerta al stock: Carrito, Pedidos y Pagos verifican y descuentan unidades a través de Catálogo.
- **Sin ciclos:** Catálogo y Usuarios no requieren interfaces de otros subsistemas de negocio. Carrito requiere Catálogo, Pedidos requiere Carrito, y Pagos requiere Pedidos.
- Cada interfaz la realiza un service de NestJS, con los mismos nombres de operación que en las clases de diseño.

## Trazabilidad del análisis al diseño

| Control (análisis) | Clases de diseño | Interfaz que realiza |
|---|---|---|
| ControlCatalogo | JuguetesController, JuguetesService, CategoriasService | ICatalogo |
| ControlCuentas | AuthController, AuthService, UsuariosService | IAutenticacion, ISesion |
| ControlCarrito | CarritoController, CarritoService | ICarrito |
| ControlPedidos | PedidosController, PedidosService | IPedidos |
| ControlPago | PagosController, PagosService | IPagos |
| ControlAdminCatalogo | JuguetesController, CategoriasController (rutas con RolesGuard) | IAdminCatalogo, IInventario |
| ControlAdminPedidos | AdminPedidosController, PedidosService (rutas con RolesGuard) | IAdminPedidos |

## 6. Secuencia

Cada diagrama de secuencia se hace junto con la historia que implementa su caso de uso, con los mismos nombres de clases y métodos que el código. CU-12 Gestionar productos (06d y 06e) se diseñó antes que sus historias (HU-12 y HU-20) y guio su implementación en la release v2.0, con los nombres de las clases de diseño (04b) y de las interfaces (05b).

![Secuencia: agregar producto al carrito](png/06a-secuencia-agregar-carrito.png)

- **CU-07 Agregar producto al carrito (HU-05).** El botón de la tienda llama a `POST /carrito/items`; `JwtAuthGuard` verifica el token con `AuthService.verificarToken` (ISesion) y `CarritoService.agregarJuguete` verifica el stock con `JuguetesService.verificarStock` (IInventario) antes de guardar.
- **Fragmentos `alt`.** Sin sesión, la tienda lleva a iniciar sesión y después vuelve a la misma página; con el token vencido responde 401; sin stock responde 409 «Solo quedan N unidades» y la cantidad no cambia.
- **Una línea por juguete.** Agregar otra vez el mismo juguete actualiza la cantidad de su línea (`UPDATE`); un juguete nuevo crea la línea con cantidad 1 (`INSERT`).

![Secuencia: realizar compra, generación del pedido](png/06b-secuencia-realizar-compra.png)

- **CU-09 Realizar compra (HU-08).** La página `/comprar` valida el formulario de entrega antes de llamar a `POST /pedidos`; `PedidosService.generarPedido` lee el carrito con `CarritoService` (ICarrito) y verifica el stock de cada línea con `JuguetesService.verificarStock` (IInventario).
- **Fragmentos `alt`.** Un dato que falta o un teléfono sin 9 dígitos se corrige en el formulario; con el carrito vacío responde 400; si algún juguete supera su stock responde 409 con la lista de juguetes que hay que ajustar y no se genera el pedido.
- **Una sola transacción.** El pedido Pendiente, sus detalles con el precio vigente y el vaciado del carrito se guardan juntos o no se guarda nada (`opt`: un doble clic encuentra el carrito ya vacío y se deshace). El pago sigue en el diagrama 06c.

![Secuencia: realizar compra, pago simulado](png/06c-secuencia-pagar-pedido.png)

- **CU-09 (2/2) y CU-10 Procesar pago simulado (HU-09).** «Realizar compra» se divide en dos vistas para que cada una se lea completa. En la página de pago, `FormularioPago` valida la tarjeta antes de llamar a `POST /pedidos/{numero}/pago`; `PagosService.pagar` busca el pedido con `PedidosService` (IPedidos) y descuenta el stock con `JuguetesService` (IInventario).
- **Fragmentos `alt`.** Datos mal escritos o tarjeta vencida: 400 por campo; pedido ya pagado: 409; tarjeta que termina en 0000: 402 «Pago rechazado», se guarda el intento y el cliente puede reintentar.
- **Una sola transacción.** Pedido Pagado, descuento del stock y pago aprobado se guardan juntos o nada (`opt`: otro pago que llegó antes o un juguete sin stock hacen ROLLBACK). Del pago solo se guardan los últimos 4 dígitos y el resultado.

![Secuencia: gestionar productos, registrar y editar](png/06d-secuencia-gestionar-productos.png)

- **CU-12 Gestionar productos (1/2): registrar y editar (HU-12).** En `/admin/juguetes`, `FormularioJuguete` valida los datos antes de llamar a `POST /juguetes` o `PUT /juguetes/{id}`; la API exige `JwtAuthGuard` y después `RolesGuard` (rol ADMINISTRADOR), y `JuguetesService.registrar` o `editar` guarda el juguete. «Gestionar productos» también se divide en dos vistas.
- **Fragmentos `loop`, `alt` y `opt`.** El `loop` repite el registro o la edición por cada juguete. Los `alt` cubren a quien no es administrador (la tienda no muestra la administración y la API responde 403), el token vencido (401) y los datos inválidos. Los `opt` cubren el juguete eliminado mientras se editaba (404) y la categoría que ya no existe (400).
- **Editar no toca el stock.** El stock inicial solo se usa al registrar; después cambia con `actualizarStock` (HU-13), para no pisar las ventas que ocurran mientras el formulario está abierto.

![Secuencia: gestionar productos, eliminar](png/06e-secuencia-eliminar-juguete.png)

- **CU-12 Gestionar productos (2/2): eliminar (HU-20).** Después de confirmar, la tienda llama a `DELETE /juguetes/{id}` y `JuguetesService.desactivar` pone `activo = falso`: no se borra la fila, así que los pedidos anteriores conservan sus datos.
- **Fragmentos `alt` y `ref`.** Cancelar no llama a la API; un juguete que ya estaba eliminado responde 404. El `ref` reutiliza la verificación de sesión y rol del diagrama 06d.
- **Efecto en la compra.** El catálogo, el carrito y la compra solo consideran juguetes activos: si el juguete estaba en un carrito, al comprar la API responde 409 «Ajusta tu carrito» y lo marca «Este juguete ya no está a la venta».

## 7. Implementación

Los subsistemas y los artefactos salen de la estructura real del repositorio: cada subsistema es una carpeta de `frontend/src` o `backend/src`, y cada artefacto es un archivo del repositorio o uno que genera la compilación.

![Implementación: modelo de implementación](png/07a-modelo-implementacion.png)

- **Dos modelos lado a lado.** A la izquierda, el modelo de diseño: los subsistemas con sus interfaces en notación de bola (provista) y enchufe (requerida por el Frontend web). A la derecha, el modelo de implementación: los nodos, sus entornos de ejecución y los artefactos.
- **«manifest» en línea recta.** Cada artefacto está a la altura del subsistema que manifiesta: `.next/` manifiesta el Frontend web, cada carpeta de `dist/` su módulo NestJS y `dist/main.js` el paquete del backend (`AppModule`).
- **Sin repetir 05c.** Las interfaces que los subsistemas del backend se requieren entre sí ya están en 05c; con las del frontend, el diagrama tendría líneas cruzadas.
- **Utilidad.** El Frontend web usa next; el paquete del backend usa @nestjs/core, validación, typeorm y seguridad (esta última, solo Usuarios y autenticación). Las bibliotecas de terceros no tienen artefacto propio: viajan dentro de `.next/` y de `dist/`.

![Implementación: artefactos](png/07b-artefactos.png)

- **«manifest».** Cada carpeta compilada de `backend/dist/` manifiesta el módulo del mismo nombre, `dist/main.js` manifiesta el paquete del backend y `.next/` manifiesta la tienda completa.
- **Lo que no se sube a Git.** `.next/` y `dist/` se generan con `next build` y `nest build` («derive»); Vercel y Render los compilan desde `src/` en cada cambio integrado en `main`.
- **Configuración sin secretos.** `package.json` fija Node 24.x y los comandos de compilación; `.env.example` lista los nombres de las variables, y sus valores solo están en los paneles de Vercel y Render.

## 8 y 9. Despliegue

Los dos diagramas muestran el despliegue real de producción: la tienda en Vercel, la API en Render y la base de datos en Neon. El descriptor (08) muestra los tipos de nodo y los atributos de configuración; la instancia (09), los nodos concretos con sus valores.

![Despliegue: descriptor](png/08-despliegue-descriptor.png)

- **Nodos y entornos de ejecución.** PC y smartphone del cliente con su navegador (0..* clientes por 1..* nodos de borde), red de borde de Vercel (CDN), Vercel Functions (Node.js 24), red de borde de Render (Cloudflare), Web Service de Render (Node.js 24), Neon (pooler PgBouncer y PostgreSQL 18), GitHub y la PC del equipo.
- **Artefactos desplegados.** Las páginas prerenderizadas y `.next/static` van a la red de borde; `.next/server` (rutas dinámicas), a Vercel Functions junto al componente Frontend web; cada subsistema del backend va junto a la carpeta de `dist/` que lo manifiesta, y `dist/main.js`, a Render; el esquema `trompo_feliz`, a PostgreSQL. Cada servidor tiene su «deployment spec», que apunta al ejecutable que configura.
- **Seguridad.** La nota del diagrama resume TLS, la mitigación DDoS de Vercel y Cloudflare, el JWT con `JwtAuthGuard` y `RolesGuard`, CORS, bcrypt y los secretos fuera del repositorio.
- Se dibujan con Python ([`despliegue.py`](despliegue.py)) para que los enlaces sean rectos y no se crucen.
- **Protocolos.** El navegador usa HTTPS con Vercel y HTTPS + JSON con la API (JWT en la cabecera Authorization, CORS limitado a `FRONTEND_URL`); la API y `npm run db:preparar` usan SQL sobre TLS con Neon; GitHub avisa a Vercel y a Render por webhook HTTPS para desplegar.

![Despliegue: instancia](png/09-despliegue-instancia.png)

- **Valores reales.** `el-trompo-feliz-jrivera.vercel.app` (borde `gru1`, funciones en `iad1`), `el-trompo-feliz-api.onrender.com` (plan Free, Virginia, health check `/`) y Neon `trompo-feliz` en AWS us-east-1 con PostgreSQL 18.7.
- **Cómo se comprobó.** Con las cabeceras de respuesta (`x-vercel-id`, `x-vercel-cache`, `server: cloudflare`), la configuración de cada panel y la versión que devuelve PostgreSQL. La URL de la API es la que Next.js incrustó en los bundles de producción.
- **Sin secretos.** De `DATABASE_URL`, `FRONTEND_URL` y `JWT_SECRET` solo se muestran los nombres.
