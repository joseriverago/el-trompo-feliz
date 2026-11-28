# Retrospectiva: Sprint 3

**Producto:** Tienda virtual de juguetes «El Trompo Feliz»  
**Sprint:** ETF Sprint 3, del 22/11/2026 al 28/11/2026 (fin previsto: 23/11)  
**Fecha de la Retrospectiva:** 28/11/2026, después de la Sprint Review  
**Equipo Scrum:** José Luis Rivera Gonzales (Product Owner, Scrum Master y Developer)  
**Formato:** qué salió bien, qué se puede mejorar, acciones y revisión de las acciones del Sprint 2.

Los resultados del sprint (lo terminado, la demostración y la velocidad) están en la [Sprint Review](sprint-3-review.md).

---

## 1. Qué salió bien

- **Se completó el Product Backlog.** Las 11 historias y las 2 tareas del sprint se terminaron, y la release v2.0 quedó completa.
- **Producción quedó separada del desarrollo.** Las pruebas locales usaron la rama `desarrollo` de Neon; en producción solo se hicieron las pruebas de aceptación, y los datos de prueba se eliminaron.
- **El control de acceso se resolvió en un solo lugar.** `@SoloAdministrador()` aplica `JwtAuthGuard` y `RolesGuard` a todas las rutas de administración; la API responde 401 sin sesión y 403 a un cliente.
- **Las reglas de concurrencia se repitieron con el mismo patrón.** El cambio de estado de un pedido usa un `UPDATE` condicional, como el pago del Sprint 2.
- **Las pruebas pasaron de 147 a 327:** 243 en el backend y 84 en el frontend, que antes no tenía ninguna.
- **Las capturas se versionaron durante el sprint**, junto con cada historia o con la actividad siguiente.
- **Los diagramas se actualizaron con los nombres del código** y se renderizaron al primer intento.

## 2. Qué se puede mejorar

| Problema | Causa | Efecto |
|---|---|---|
| El sprint terminó 5 días después de lo previsto. | Entre el 22/11 por la noche y el 28/11 no se integró trabajo. El Planning contó las horas de capacidad, pero no cuándo estarían disponibles. | La meta se cumplió fuera de plazo y la fecha de la release v2.0 cambió. |
| Las 6 historias de administración quedaron En curso hasta el final. | Probarlas en producción exigía que el Product Owner iniciara sesión como administrador, y esa prueba se dejó para un solo momento. | El burndown cayó de 19 a 0 puntos en pocos minutos y no mostró el avance real. |
| Las pruebas no se ejecutan en los pull requests. | El repositorio no tiene un flujo de integración continua; la única verificación automática es el despliegue de Vercel. | Una prueba rota solo se detecta si alguien ejecuta `npm test` antes de integrar. |
| Las horas estimadas quedaron muy lejos de las reales. | La estimación se basó en el trabajo manual, y el código se escribió con apoyo de un asistente de IA. | La capacidad comprometida no sirvió para planificar fechas. |
| Dos criterios de HU-20 se comprobaron solo en local. | Repetirlos en producción exigía alterar un pedido o el carrito de una cuenta real de la tienda. | La evidencia de producción de HU-20 está incompleta. |

## 3. Acciones

El Product Backlog quedó vacío. Estas acciones se aplican a un mantenimiento del producto o al siguiente proyecto.

| # | Acción | Cómo se comprueba |
|---|---|---|
| 1 | **Planificar con fechas disponibles**, no solo con horas: el Planning anota en qué días y a qué horas se trabajará. | El sprint termina en su fecha prevista. |
| 2 | **Probar cada historia en producción apenas se despliega**, y agendar desde el Planning los pasos que necesitan al Product Owner. | Ninguna historia integrada espera más de un día en En curso. |
| 3 | **Agregar GitHub Actions** que ejecute `npm test` y la compilación de `backend` y `frontend` en cada pull request. | Cada PR muestra el resultado de las pruebas antes de integrarse. |
| 4 | **Estimar con los tiempos reales de este sprint** e incluir aparte la revisión humana del código generado. | La diferencia entre horas estimadas y reales es menor al 30 %. |
| 5 | **Preparar datos de prueba en producción** (un cliente y sus pedidos) para demostrar todos los criterios sin tocar datos reales. | La Review no tiene criterios comprobados solo en local. |

## 4. Revisión de las acciones del Sprint 2

| # | Acción del Sprint 2 | Resultado | Evidencia |
|---|---|---|---|
| 1 | Separar la base de datos de desarrollo | Cumplida | Rama `desarrollo` de Neon ([captura](../evidencias/sprint-3/s3-04-neon-rama-desarrollo.png)); el `backend/.env` local apunta a ella. |
| 2 | Versionar las capturas a medida que se toman | Cumplida | Las capturas locales van en el PR de su historia; las de producción y Jira, en el PR siguiente. |
| 3 | Revisar la clave de Jira antes de cada PR | Cumplida | Todos los commits del sprint citan su clave `ETF`. |
| 4 | Agregar pruebas al frontend | Cumplida | T-09 (PR #27) antes de los formularios de administración; hoy son 84 pruebas. |
| 5 | Estimar con datos reales y comparar horas | Cumplida en parte | La [Review](sprint-3-review.md#2-lo-comprometido-y-lo-terminado) compara las horas, pero con los tiempos entre integraciones y no con los de Jira, y la estimación quedó lejos de lo real. |
| 6 | Escribir las reglas de PlantUML | Cumplida | Sección «Reglas de PlantUML usadas» en [`docs/uml/README.md`](../uml/README.md). |
