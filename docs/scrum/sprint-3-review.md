# Sprint Review: Sprint 3

**Producto:** Tienda virtual de juguetes «El Trompo Feliz»  
**Sprint:** ETF Sprint 3 (Jira, espacio `ETF`)  
**Fecha del sprint:** se inició en Jira el 22/11/2026 a las 18:31, con fin previsto el 23/11/2026 a las 23:59. El trabajo se terminó el **28/11/2026**, después del fin previsto.  
**Fecha de la Review:** 28/11/2026, con las 11 historias terminadas y antes de cerrar el sprint en Jira; la sección 9 se agregó al cerrarlo.  
**Equipo Scrum:** José Luis Rivera Gonzales (Product Owner, Scrum Master y Developer)  
**Partes interesadas:** el docente del curso, que tiene acceso al tablero de Jira, al repositorio y a la tienda publicada.

El plan del sprint está en el [Sprint 3 Planning](sprint-3-planning.md) y la Retrospectiva, en [`sprint-3-retrospectiva.md`](sprint-3-retrospectiva.md).

---

## 1. Meta del sprint y resultado

> «El cliente sigue sus pedidos y cierra sesión, el visitante busca y filtra el catálogo, y el administrador gestiona juguetes, stock, categorías y pedidos; la release v2.0 queda publicada».

**Resultado: la meta se cumplió, con 5 días de retraso.** En la tienda publicada:

- el cliente ve su historial y el estado de cada pedido, y cierra sesión;
- el visitante busca juguetes por nombre y los filtra por categoría, edad y precio;
- el administrador gestiona juguetes, categorías, stock y pedidos.

Con este sprint queda completa la **release v2.0 (Seguimiento y administración)**: HU-10 a HU-20, 31 puntos. No quedan historias en el Product Backlog.

## 2. Lo comprometido y lo terminado

El Planning comprometió 11 historias (31 puntos) y 2 tareas técnicas, estimadas en 13,5 horas.

| Orden | Clave | ID | Actividad | Puntos | Horas estimadas | Tiempo real | PR | Estado |
|---|---|---|---|---|---|---|---|---|
| 1 | ETF-17 | HU-10 | Consultar mi historial de pedidos | 2 | 0,75 | 11 min | [#25](https://github.com/joseriverago/el-trompo-feliz/pull/25) | Terminado |
| 2 | ETF-18 | HU-11 | Ver el detalle y el estado de un pedido | 2 | 0,75 | 9 min | [#26](https://github.com/joseriverago/el-trompo-feliz/pull/26) | Terminado |
| 3 | ETF-36 | T-09 | Agregar pruebas automatizadas al frontend | — | 1,5 | 14 min | [#27](https://github.com/joseriverago/el-trompo-feliz/pull/27) | Terminado |
| 4 | ETF-19 | HU-12 | Registrar y editar juguetes | 5 | 2 | 26 min | [#28](https://github.com/joseriverago/el-trompo-feliz/pull/28) | Terminado |
| 5 | ETF-20 | HU-13 | Actualizar el stock | 3 | 1 | 8 min | [#29](https://github.com/joseriverago/el-trompo-feliz/pull/29) | Terminado |
| 6 | ETF-27 | HU-20 | Eliminar juguetes | 2 | 0,5 | 15 min | [#30](https://github.com/joseriverago/el-trompo-feliz/pull/30) | Terminado |
| 7 | ETF-21 | HU-14 | Consultar los pedidos de la tienda | 3 | 1 | sin medir (1) | [#31](https://github.com/joseriverago/el-trompo-feliz/pull/31) | Terminado |
| 8 | ETF-22 | HU-15 | Cambiar el estado de un pedido | 3 | 1 | 5 min | [#32](https://github.com/joseriverago/el-trompo-feliz/pull/32) | Terminado |
| 9 | ETF-23 | HU-16 | Buscar juguetes por nombre | 2 | 0,5 | 4 min | [#33](https://github.com/joseriverago/el-trompo-feliz/pull/33) | Terminado |
| 10 | ETF-24 | HU-17 | Filtrar juguetes por categoría, edad y precio | 5 | 1,5 | 5 min | [#34](https://github.com/joseriverago/el-trompo-feliz/pull/34) | Terminado |
| 11 | ETF-25 | HU-18 | Cerrar sesión | 1 | 0,25 | 5 min | [#35](https://github.com/joseriverago/el-trompo-feliz/pull/35) | Terminado |
| 12 | ETF-26 | HU-19 | Gestionar categorías | 3 | 1,25 | 6 min | [#36](https://github.com/joseriverago/el-trompo-feliz/pull/36) | Terminado |
| 13 | ETF-37 | T-10 | Actualizar los diagramas, el README y las evidencias | — | 1,5 | cerca de 2 h (2) | [#37](https://github.com/joseriverago/el-trompo-feliz/pull/37) | Terminado |

**Cómo se midió el tiempo real:** es el tiempo entre integraciones consecutivas en `main` (hora de Lima). En Jira, las historias de administración pasaron a Terminado recién después de probarlas en producción, así que sus tiempos de En curso incluyen esperas. El código se desarrolló con apoyo de un asistente de IA y la supervisión del Developer; por eso los tiempos reales son mucho menores que los estimados.

1. HU-14 se empezó el 22/11 por la noche y se integró el 28/11 a las 13:06, con una pausa en medio.
2. T-10 incluye las pruebas de producción de las 6 historias de administración y la espera del inicio de sesión del administrador.

HU-20 se adelantó respecto del orden del Planning, para terminar junto con las demás historias de administración del catálogo.

**Resumen:** 11 de 11 historias (31 puntos) y las 2 tareas.

## 3. Incremento

| Parte | Dirección pública |
|---|---|
| Tienda (frontend Next.js en Vercel) | https://el-trompo-feliz-jrivera.vercel.app |
| API (backend NestJS en Render) | https://el-trompo-feliz-api.onrender.com |

**Lo nuevo en la tienda:**

- **Mis pedidos** (`/pedidos`, `/pedidos/{numero}`): historial, detalle, seguimiento del estado y «Pagar ahora» en los pedidos pendientes.
- **Catálogo** (`/`): búsqueda por nombre y filtros de categoría, edad y precio.
- **Cerrar sesión** desde el encabezado.
- **Administración** (`/admin`), solo para cuentas con rol administrador:
  - juguetes: registrar, editar y eliminar (se desactivan, no se borran);
  - categorías: registrar, editar y eliminar las que no tienen juguetes;
  - inventario: actualizar el stock y ver cuáles tienen 5 unidades o menos;
  - pedidos: ver todos, filtrarlos y marcarlos como Enviado o Entregado.

**Rutas nuevas de la API:** `GET /pedidos`, `GET /categorias`, `POST`, `PUT`, `PATCH` y `DELETE` de `/juguetes`, `POST`, `PUT` y `DELETE` de `/categorias`, `GET /admin/pedidos`, `GET /admin/pedidos/:numero` y `PATCH /admin/pedidos/:numero/estado`. `GET /juguetes` acepta filtros. Las rutas de administración exigen sesión (`JwtAuthGuard`) y rol administrador (`RolesGuard`).

**Modelos UML:** los diagramas 04a, 04b, 04c, 05b, 06d, 06e y 07a se actualizaron con lo construido; [`docs/uml/README.md`](../uml/README.md) incluye ahora las reglas de PlantUML.

**Base de datos:** el esquema no cambió. Las pruebas locales usaron la rama `desarrollo` de Neon.

## 4. Demostración contra los criterios de aceptación

El Product Owner revisó cada criterio primero en local y después en la tienda publicada. Para las historias de administración se usó la cuenta de administrador; los datos de prueba creados en producción (un juguete y una categoría) se eliminaron al terminar.

Las capturas están en [`docs/evidencias/sprint-3`](../evidencias/sprint-3).

| Historia | Criterio | Resultado | Evidencia |
|---|---|---|---|
| **HU-10** (ETF-17) | 1. Historial con número, fecha, total y estado, del más reciente al más antiguo | Cumple | [local](../evidencias/sprint-3/h10-01-local-mis-pedidos-solo-los-mios.png), [producción](../evidencias/sprint-3/h10-03-produccion-mis-pedidos-prueba-1.png) |
| | 2. Solo ve sus pedidos | Cumple | [local](../evidencias/sprint-3/h10-01-local-mis-pedidos-solo-los-mios.png) |
| | 3. Sin pedidos, «Todavía no tienes pedidos» | Cumple (en local) | [local](../evidencias/sprint-3/h10-02-local-todavia-no-tienes-pedidos.png) |
| **HU-11** (ETF-18) | 1. Detalle con juguetes, total, entrega y estado | Cumple | [local](../evidencias/sprint-3/h11-01-local-detalle-pedido-pagado.png), [producción](../evidencias/sprint-3/h11-05-produccion-detalle-pedido.png) |
| | 2. «Pagar ahora» en un pedido Pendiente | Cumple (en local) | [botón](../evidencias/sprint-3/h11-02-local-pendiente-pagar-ahora.png), [pago](../evidencias/sprint-3/h11-03-local-pagar-ahora-lleva-al-pago.png) |
| | 3. Pedido ajeno: «Pedido no encontrado» | Cumple | [local](../evidencias/sprint-3/h11-04-local-pedido-de-otro-cliente-no-encontrado.png), [producción](../evidencias/sprint-3/h11-06-produccion-pedido-ajeno-no-encontrado.png) |
| **HU-12** (ETF-19) | 1. Lista de juguetes y «Nuevo juguete» | Cumple | [producción](../evidencias/sprint-3/h12-09-produccion-lista.png) |
| | 2. Registrar un juguete que aparece en el catálogo | Cumple | [producción](../evidencias/sprint-3/h12-11-produccion-registrado.png), [catálogo local](../evidencias/sprint-3/h12-04-local-juguete-en-el-catalogo.png) |
| | 3. Editar y ver los datos nuevos | Cumple | [edición](../evidencias/sprint-3/h12-12-produccion-editar.png), [catálogo](../evidencias/sprint-3/h12-13-produccion-catalogo-con-datos-editados.png) |
| | 4. Datos inválidos: error y no se guarda | Cumple | [producción](../evidencias/sprint-3/h12-10-produccion-datos-invalidos.png) |
| | 5. Quien no es administrador no entra | Cumple | [producción](../evidencias/sprint-3/h12-08-produccion-cliente-sin-acceso.png) |
| **HU-13** (ETF-20) | 1. Inventario con «Stock bajo» | Cumple | [producción](../evidencias/sprint-3/h13-06-produccion-inventario.png) |
| | 2. Guardar la nueva cantidad | Cumple | [producción](../evidencias/sprint-3/h13-08-produccion-stock-actualizado.png) |
| | 3. Con stock 0, «Agotado» en el catálogo | Cumple | [producción](../evidencias/sprint-3/h13-09-produccion-catalogo-agotado.png) |
| | 4. Valor inválido: error y no cambia | Cumple | [producción](../evidencias/sprint-3/h13-07-produccion-cantidad-invalida.png) |
| **HU-14** (ETF-21) | 1. Todos los pedidos, del más reciente al más antiguo | Cumple | [producción](../evidencias/sprint-3/h14-04-produccion-lista-de-pedidos.png) |
| | 2. Filtro por estado | Cumple | [producción](../evidencias/sprint-3/h14-05-produccion-filtro-pendiente.png) |
| | 3. Detalle del pedido | Cumple | [producción](../evidencias/sprint-3/h14-06-produccion-detalle-del-pedido.png) |
| **HU-15** (ETF-22) | 1. De Pagado a Enviado, visible para el cliente | Cumple | [administrador](../evidencias/sprint-3/h15-07-produccion-marcado-enviado.png), [cliente](../evidencias/sprint-3/h15-08-produccion-cliente-lo-ve-enviado.png) |
| | 2. De Enviado a Entregado | Cumple | [producción](../evidencias/sprint-3/h15-09-produccion-entregado-sin-acciones.png) |
| | 3. Un pedido Pendiente no se puede enviar | Cumple (la API responde 409 en las pruebas) | [producción](../evidencias/sprint-3/h15-06-produccion-pendiente-espera-pago.png) |
| | 4. Un pedido Entregado ya no cambia | Cumple | [producción](../evidencias/sprint-3/h15-09-produccion-entregado-sin-acciones.png) |
| **HU-16** (ETF-23) | 1. Parte del nombre, sin importar mayúsculas | Cumple | [producción](../evidencias/sprint-3/h16-04-produccion-busqueda.png) |
| | 2. Sin coincidencias, el aviso | Cumple | [producción](../evidencias/sprint-3/h16-05-produccion-sin-coincidencias.png) |
| | 3. Al borrar el texto, todo el catálogo | Cumple (en local) | [local](../evidencias/sprint-3/h16-03-busqueda-borrada.png) |
| **HU-17** (ETF-24) | 1. Filtro por categoría | Cumple | [local](../evidencias/sprint-3/h17-01-categoria-peluches.png) |
| | 2. Filtro por rango de edad | Cumple | [local](../evidencias/sprint-3/h17-02-edad-9-a-12.png) |
| | 3. Rango de precio y aviso si está invertido | Cumple | [rango](../evidencias/sprint-3/h17-03-rango-de-precio.png), [aviso](../evidencias/sprint-3/h17-08-produccion-precios-invertidos.png) |
| | 4. Filtros combinados y «Limpiar filtros» | Cumple | [producción](../evidencias/sprint-3/h17-07-produccion-filtros-combinados.png), [limpiar](../evidencias/sprint-3/h17-06-limpiar-filtros.png) |
| **HU-18** (ETF-25) | 1. «Cerrar sesión» vuelve al catálogo como visitante | Cumple | [producción](../evidencias/sprint-3/h18-05-produccion-catalogo-visitante.png) |
| | 2. Después se pide iniciar sesión | Cumple | [producción](../evidencias/sprint-3/h18-06-produccion-carrito-pide-sesion.png) |
| **HU-19** (ETF-26) | 1. Categoría nueva en la lista y en el filtro | Cumple | [lista](../evidencias/sprint-3/h19-10-produccion-categoria-registrada.png), [filtro local](../evidencias/sprint-3/h19-06-nueva-categoria-en-el-filtro.png) |
| | 2. Nombre repetido | Cumple | [producción](../evidencias/sprint-3/h19-09-produccion-nombre-repetido.png) |
| | 3. Los juguetes muestran el nombre nuevo | Cumple | [producción](../evidencias/sprint-3/h19-13-produccion-juguete-con-nombre-nuevo.png) |
| | 4. No se elimina con juguetes; vacía sí | Cumple | [con juguetes](../evidencias/sprint-3/h19-12-produccion-no-elimina-con-juguetes.png), [eliminada](../evidencias/sprint-3/h19-14-produccion-categoria-eliminada.png) |
| **HU-20** (ETF-27) | 1. Sale del catálogo y se avisa al comprar | Cumple (el aviso al comprar, en local) | [producción](../evidencias/sprint-3/h20-09-produccion-catalogo-sin-el-juguete.png), [aviso](../evidencias/sprint-3/h20-05-aviso-al-comprar.png) |
| | 2. Los pedidos anteriores conservan sus datos | Cumple (en local) | [local](../evidencias/sprint-3/h20-06-pedido-anterior-conserva-datos.png) |
| | 3. Al cancelar, el juguete sigue igual | Cumple | [confirmación](../evidencias/sprint-3/h20-07-produccion-confirmacion.png); tras cancelar seguía en la lista y en la API |

Los casos marcados «en local» no se repitieron en producción para no alterar datos de pedidos ni crear cuentas.

<p>
  <img src="../evidencias/sprint-3/h17-07-produccion-filtros-combinados.png" alt="Filtros del catálogo en la tienda publicada" width="49%">
  <img src="../evidencias/sprint-3/h15-09-produccion-entregado-sin-acciones.png" alt="Pedido entregado en la administración" width="49%">
</p>

## 5. Revisión de la Definición de Terminado

Se revisó la [Definición de Terminado](definicion-de-listo-y-terminado.md#definición-de-terminado-definition-of-done) para las 11 historias:

| Punto de la DoD | Resultado |
|---|---|
| Cumple todos sus criterios de aceptación | Sí (tabla anterior) |
| Valida en el navegador y en el servidor | Sí en las que reciben datos (HU-12 a HU-17, HU-19 y HU-20) |
| Los datos vienen de PostgreSQL (Neon) | Sí |
| TypeScript y `npm run build` sin errores | Sí, en `frontend` y `backend` el 28/11 |
| Rama propia y pull request | Sí: #25, #26 y #28 a #36 |
| Commits con la clave de Jira | Sí: todos los commits del sprint la citan |
| Sin contraseñas ni cadenas de conexión en el repositorio | Sí |
| Desplegado y verificado en la URL pública | Sí, con las excepciones marcadas «en local» |
| Diagramas UML coherentes con el código | Sí: 04a, 04b, 04c, 05b, 06d, 06e y 07a |
| En la columna Terminado de Jira | Sí |

**Pruebas automatizadas:** 243 en el backend (24 archivos) y 84 en el frontend (15 archivos), todas pasan; al cierre del Sprint 2 eran 147 en el backend y ninguna en el frontend. Se ejecutan en local antes de cada pull request. La verificación automática del repositorio es el despliegue de Vercel: **no ejecuta las pruebas**.

## 6. Burndown y velocidad

![Burndown del Sprint 3 en Jira](../evidencias/sprint-3/s3-13-jira-burndown-sprint-3.png)

| Fecha y hora aproximadas | Trabajo restante | Qué pasó |
|---|---|---|
| 22/11 18:31 | 31 puntos | Inicio del sprint |
| 22/11 19:57 | 29 | Terminó HU-10 |
| 22/11 20:07 | 27 | Terminó HU-11 |
| 22/11 20:40 | 27 | Terminó T-09 (no lleva puntos) |
| 23/11 23:59 | 27 | Fin previsto del sprint; HU-12, HU-13 y HU-20 estaban integradas, sin probar en producción |
| 28/11 13:37 | 19 | Terminaron HU-16, HU-17 y HU-18 |
| 28/11 15:20 a 15:24 | **0** | Terminaron HU-12, HU-13, HU-14, HU-15, HU-19 y HU-20 |

- **Velocidad del Sprint 3: 31 puntos**, todo lo comprometido, pero en 6 días de calendario en lugar de los 2 previstos. No se compara directamente con la del Sprint 2 (24 puntos en un día).
- La línea queda plana entre el 22/11 a las 21:05 y el 28/11 a las 13:00: no se integró trabajo.

El informe de velocidad de Jira compara los tres sprints: 29 puntos comprometidos y 5 terminados en el Sprint 1, 24 y 24 en el Sprint 2, y 31 y 31 en el Sprint 3. El promedio es de 20 puntos.

![Informe de velocidad de Jira con los tres sprints](../evidencias/sprint-3/s3-14-jira-informe-de-velocidad.png)

## 7. Cambios en el Product Backlog

- **Release v2.0:** completa, con HU-10 a HU-20 (31 puntos).
- **El Product Backlog queda sin historias pendientes:** 20 de 20 historias y 60 de 60 puntos.
- Las secciones de las historias y el plan de entregas se actualizaron con el sprint en que se terminó cada una.

## 8. Riesgos y pendientes

| Riesgo o pendiente | Qué se podría hacer |
|---|---|
| Ningún flujo automático ejecuta las pruebas en los pull requests. | Agregar GitHub Actions con `npm test` en `backend` y `frontend`. |
| Una categoría cuyos únicos juguetes están eliminados no se puede borrar, porque los pedidos anteriores los conservan. La tienda lo explica. | Permitir reasignar los juguetes eliminados, o archivar la categoría. |
| El aviso al comprar un juguete eliminado se probó solo en local. | Repetirlo en producción con un cliente de prueba. |
| El plan gratuito de Render duerme la API tras 15 minutos sin visitas. | La tienda muestra un aviso mientras despierta. Antes de una demostración se abre `/salud`. |

## 9. Cierre en Jira

Después de la Review y la Retrospectiva, el 28/11/2026:

1. **Las historias de administración pasaron a Terminado** con un comentario de verificación: [ETF-19](../evidencias/sprint-3/h12-14-jira-etf-19-terminado.png), [ETF-20](../evidencias/sprint-3/h13-10-jira-etf-20-terminado.png), [ETF-21](../evidencias/sprint-3/h14-07-jira-etf-21-terminado.png), [ETF-22](../evidencias/sprint-3/h15-10-jira-etf-22-terminado.png), [ETF-26](../evidencias/sprint-3/h19-15-jira-etf-26-terminado.png) y [ETF-27](../evidencias/sprint-3/h20-10-jira-etf-27-terminado.png). La «verificación de CI» que citan esos comentarios es el despliegue de Vercel.
2. **T-10 (ETF-37) pasó a Terminado** tras integrar el PR #37 ([t10-01](../evidencias/sprint-3/t10-01-jira-etf-37-terminado.png)). El tablero quedó con las 13 actividades en Terminado ([t10-02](../evidencias/sprint-3/t10-02-jira-tablero-trece-terminadas.png)).
3. **Se publicó la release v2.0** con fecha 28/11/2026 y 16 actividades, todas terminadas ([s3-07](../evidencias/sprint-3/s3-07-jira-publicar-v2-0.png), [s3-08](../evidencias/sprint-3/s3-08-jira-v2-0-publicada.png)).
4. **Se completó el ETF Sprint 3** con sus 13 actividades y 31 puntos ([s3-09](../evidencias/sprint-3/s3-09-jira-sprint-3-todo-terminado.png), [s3-10](../evidencias/sprint-3/s3-10-jira-completar-sprint-3.png)). El backlog quedó vacío; Jira creó un ETF Sprint 4 sin actividades ([s3-11](../evidencias/sprint-3/s3-11-jira-sprint-3-completado.png)).
5. **Las 7 épicas (ETF-1 a ETF-7) pasaron a Terminado** ([s3-12](../evidencias/sprint-3/s3-12-jira-epicas-terminadas.png)). El espacio no tiene actividades abiertas.

<p>
  <img src="../evidencias/sprint-3/s3-08-jira-v2-0-publicada.png" alt="Release v2.0 publicada en Jira" width="49%">
  <img src="../evidencias/sprint-3/s3-12-jira-epicas-terminadas.png" alt="Las 7 épicas terminadas en Jira" width="49%">
</p>
