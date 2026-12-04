"""Modelo de implementación de El Trompo Feliz (vista 1/2; la 2/2 es 07b-artefactos.puml).

A la izquierda, el modelo de diseño: los subsistemas con sus interfaces en notación de bola (provista) y enchufe
(requerida por el frontend). A la derecha, el modelo de implementación: los nodos, sus entornos de ejecución y los
artefactos. Cada artefacto se dibuja a la altura del subsistema que manifiesta, así las relaciones «manifest» son
líneas rectas. Las interfaces que los subsistemas del backend se requieren entre sí están en 05c y no se repiten.
Uso: python implementacion.py
"""
from dibujo import F_INTERFAZ, Lienzo, TINTA


def dibujar():
    c = Lienzo(1400, 1090)
    c.titulo("Implementación (1/2) · Modelo de implementación",
             "El Trompo Feliz · subsistemas del diseño, artefactos que los manifiestan y nodos donde se ejecutan")

    c.marco(20, 80, 900, 1070, "Modelo de diseño")
    c.marco(920, 80, 1380, 1070, "Modelo de implementación")

    # ---------------------------------------------------------------- modelo de diseño
    c.subsistema(640, 200, 860, 265, "Frontend web", "frontend/src")
    c.paquete(380, 390, 890, 905, "Backend API · backend/src")

    filas = [("Catálogo", "juguetes/, categorias/", 450, ["ICatalogo", "IAdminCatalogo"]),
             ("Usuarios y autenticación", "usuarios/, auth/", 535, ["IAutenticacion"]),
             ("Carrito", "carrito/", 620, ["ICarrito"]),
             ("Pedidos", "pedidos/", 705, ["IPedidos", "IAdminPedidos"]),
             ("Pagos", "pagos/", 790, ["IPagos"])]
    interfaces = []
    for nombre, carpeta, y, ifaces in filas:
        c.subsistema(640, y - 35, 860, y + 35, nombre, carpeta)
        ys = [y] if len(ifaces) == 1 else [y - 16, y + 16]
        for yi, iface in zip(ys, ifaces):
            c.linea([(538, yi), (640, yi)])
            c.bola(530, yi)
            c.texto(548, yi - 16, iface, F_INTERFAZ, TINTA)
            interfaces.append(yi)

    # el frontend requiere las siete interfaces: la más lejana sale más arriba y por el carril exterior
    for i, yi in enumerate(sorted(interfaces, reverse=True)):
        salida, carril = 206 + i * 8, 220 + i * 20
        c.linea([(640, salida), (carril, salida), (carril, yi), (517, yi)])
        c.enchufe(530, yi, "izquierda")

    # utilidades: bibliotecas de terceros sin artefacto propio
    c.subsistema(40, 955, 200, 1035, "next", "React 19,\nTailwind CSS 4")
    utilidades = [(380, 500, "@nestjs/core", "platform-express"), (510, 630, "validación", "class-validator,\nclass-transformer"),
                  (640, 760, "typeorm", "@nestjs/typeorm, pg"), (770, 890, "seguridad", "@nestjs/jwt, bcryptjs")]
    for x0, x1, nombre, sub in utilidades:
        c.subsistema(x0, 955, x1, 1035, nombre, sub)
        c.dependencia([((x0 + x1) / 2, 905), ((x0 + x1) / 2, 955)], "«use»", ((x0 + x1) / 2 + 6, 918))
    c.dependencia([(750, 200), (750, 160), (120, 160), (120, 955)], "«use»", (128, 900))

    # ---------------------------------------------------------------- modelo de implementación
    n = c.nodo(940, 110, 1360, 290, "device", ("Servidor web (Vercel)", False))
    c.entorno(n[0] + 12, n[1] + 44, n[2] - 10, n[3] - 10, ("Vercel Functions (Node.js 24)", False))
    c.artefacto(1020, 212, 1280, 252, "executable", (".next/ (next build)", False))

    n = c.nodo(940, 315, 1360, 930, "device", ("Servidor de aplicaciones (Render)", False))
    c.entorno(n[0] + 12, n[1] + 44, n[2] - 10, n[3] - 10, ("Web Service (Node.js 24)", False))
    artefactos = ["dist/juguetes/ · dist/categorias/", "dist/usuarios/ · dist/auth/", "dist/carrito/",
                  "dist/pedidos/", "dist/pagos/"]
    for archivo, (_, _, y, _) in zip(artefactos, filas):
        c.artefacto(1020, y - 20, 1290, y + 20, "library", (archivo, False))
    c.artefacto(1020, 855, 1290, 895, "executable", ("dist/main.js", False))

    # ---------------------------------------------------------------- «manifest»: artefacto → subsistema
    for y in [232] + [fila[2] for fila in filas]:
        c.dependencia([(1020, y), (860, y)], "«manifest»", (972, y - 18), "ma")
    c.dependencia([(1020, 875), (890, 875)], "«manifest»", (972, 857), "ma")

    c.leyenda(940, 950, 1360, [
        ("bola", "Interfaz provista (bola)"),
        ("enchufe", "Interfaz requerida (enchufe)"),
        ("dependencia", "«manifest»: artefacto → subsistema · «use»"),
    ])
    return c


if __name__ == "__main__":
    print(dibujar().guardar("07a-modelo-implementacion.png"))
