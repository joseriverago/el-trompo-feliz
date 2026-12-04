"""Subsistemas e interfaces de El Trompo Feliz (vistas 1/3 y 2/3; la 3/3 está en 05b-subsistemas-operaciones.puml).

05a: los subsistemas por capas (presentación, lógica de negocio y utilidad) con sus interfaces provistas.
05c: las interfaces que cada subsistema del backend requiere de los demás, con las operaciones que llama.
Los datos salen del código: cada subsistema es un módulo de NestJS y lo que requiere son los imports de su
*.module.ts (AuthModule, JuguetesModule, CarritoModule y PedidosModule exportan sus services).
Uso: python subsistemas.py
"""
from dibujo import F_ETQ, F_INTERFAZ, F_NOM, GRIS, Lienzo, LINEA, TINTA


def vista_por_capas():
    c = Lienzo(1400, 860)
    c.titulo("Subsistemas e interfaces (1/3) · Subsistemas por capas con sus interfaces provistas",
             "El Trompo Feliz · el frontend requiere las siete interfaces públicas del backend; las bibliotecas de terceros forman la capa de utilidad")

    c.leyenda(30, 72, 430, [
        ("bola", "Interfaz provista: la realiza el subsistema"),
        ("dependencia", "El frontend requiere la interfaz (rutas REST)"),
        ("dependencia", "«use»: usa una biblioteca de terceros"),
    ])

    # ---------------------------------------------------------------- capa de presentación
    c.paquete(520, 97, 880, 207, "Presentación · frontend Next.js en Vercel", "layer")
    c.subsistema(610, 120, 790, 185, "Frontend web", "frontend/src")

    # ---------------------------------------------------------------- capa de lógica de negocio
    c.paquete(30, 302, 1370, 600, "Lógica de negocio · backend NestJS en Render", "layer")
    subsistemas = [(55, 295, "Catálogo", "juguetes/, categorias/"), (325, 585, "Usuarios y autenticación", "usuarios/, auth/"),
                   (615, 815, "Carrito", "carrito/"), (845, 1085, "Pedidos", "pedidos/"), (1115, 1345, "Pagos", "pagos/")]
    for x0, x1, nombre, carpeta in subsistemas:
        c.subsistema(x0, 450, x1, 530, nombre, carpeta)

    # interfaces provistas: bola sobre su subsistema
    yb = 365
    interfaces = [(120, "ICatalogo"), (235, "IAdminCatalogo"), (455, "IAutenticacion"), (715, "ICarrito"),
                  (905, "IPedidos"), (1025, "IAdminPedidos"), (1230, "IPagos")]
    for x, nombre in interfaces:
        c.linea([(x, yb + 8), (x, 450)])
        c.bola(x, yb, nombre, (x + 13, yb), "lm")

    # el frontend requiere las siete interfaces: carriles escalonados que no se cruzan
    salidas = {120: (640, 228), 235: (660, 244), 455: (680, 260), 715: (715, None),
               905: (740, 260), 1025: (760, 244), 1230: (780, 228)}
    for x, _ in interfaces:
        sx, carril = salidas[x]
        if carril is None:
            c.dependencia([(sx, 185), (sx, yb - 8)])
        else:
            c.dependencia([(sx, 185), (sx, carril), (x, carril), (x, yb - 8)])

    # ---------------------------------------------------------------- capa de utilidad
    c.paquete(30, 702, 1370, 830, "Utilidad · bibliotecas de terceros", "layer")
    utilidades = [(55, 295, "@nestjs/core", "platform-express"), (325, 585, "seguridad", "@nestjs/jwt, bcryptjs"),
                  (615, 815, "validación", "class-validator, class-transformer"),
                  (845, 1085, "typeorm", "@nestjs/typeorm, pg"), (1115, 1345, "next", "React 19, Tailwind CSS 4")]
    for x0, x1, nombre, sub in utilidades:
        c.subsistema(x0, 726, x1, 806, nombre, sub)

    # «use»: el paquete del backend usa @nestjs/core, validación y typeorm; Usuarios usa seguridad
    for x in (175, 715, 965):
        c.dependencia([(x, 600), (x, 726)], "«use»", (x + 8, 652))
    c.dependencia([(455, 530), (455, 726)], "«use»", (463, 652))
    # el frontend usa next
    c.dependencia([(790, 152), (1388, 152), (1388, 766), (1345, 766)], "«use»", (1090, 134))
    # las pestañas van encima de las líneas que pasan por detrás
    c.paquete(30, 302, 1370, 600, "Lógica de negocio · backend NestJS en Render", "layer", solo_pestana=True)
    c.paquete(30, 702, 1370, 830, "Utilidad · bibliotecas de terceros", "layer", solo_pestana=True)
    return c


def vista_requeridas():
    c = Lienzo(1400, 600)
    c.titulo("Subsistemas e interfaces (2/3) · Interfaces requeridas entre los subsistemas del backend",
             "El Trompo Feliz · cada flecha va del subsistema que requiere la interfaz a la interfaz, con las operaciones que llama")

    fila = [(40, 250, "Pagos", "pagos/ · PagosModule"), (400, 610, "Pedidos", "pedidos/ · PedidosModule"),
            (760, 970, "Carrito", "carrito/ · CarritoModule"), (1120, 1340, "Catálogo", "juguetes/, categorias/")]
    for x0, x1, nombre, sub in fila:
        c.subsistema(x0, 190, x1, 270, nombre, sub)
    c.subsistema(560, 470, 850, 550, "Usuarios y autenticación", "usuarios/, auth/ · AuthModule")

    # interfaces provistas a la izquierda de su subsistema
    y = 230
    for x, nombre, hasta in [(355, "IPedidos", 400), (715, "ICarrito", 760), (1075, "IInventario", 1120)]:
        c.linea([(x + 8, y), (hasta, y)])
        c.bola(x, y, nombre, (x, y + 14), "ma")
    c.linea([(705, 408), (705, 470)])
    c.bola(705, 400, "ISesion", (696, 432), "rm")

    # requeridas en la misma fila
    c.dependencia([(250, y), (347, y)], "obtenerPedido\nmarcarPagado", (256, y - 34))
    c.dependencia([(610, y), (707, y)], "obtenerCarrito\nvaciar", (616, y - 34))
    c.dependencia([(970, y), (1067, y)], "verificarStock", (976, y - 20))
    # requeridas de IInventario por encima de la fila
    c.dependencia([(505, 190), (505, 150), (1071, 150), (1071, 222)], "verificarStock", (790, 134))
    c.dependencia([(145, 190), (145, 112), (1079, 112), (1079, 222)], "descontarStock", (560, 96))
    # requeridas de ISesion por debajo de la fila
    c.dependencia([(145, 270), (145, 400), (697, 400)], "verificarToken", (300, 383))
    c.dependencia([(505, 270), (505, 360), (701, 360), (701, 392)], "verificarToken", (530, 343))
    c.dependencia([(865, 270), (865, 330), (709, 330), (709, 392)], "verificarToken", (730, 313))
    c.dependencia([(1230, 270), (1230, 400), (713, 400)], "verificarToken (rutas de administración)", (895, 383))

    c.leyenda(30, 455, 500, [
        ("bola", "Interfaz provista: la realiza el service del subsistema"),
        ("dependencia", "Interfaz requerida, con las operaciones que llama"),
    ])
    c.texto(880, 470, "Usuarios y autenticación no requiere ninguna interfaz.", F_ETQ, GRIS)
    c.texto(880, 488, "Las dependencias no forman ciclos.", F_ETQ, GRIS)
    return c


if __name__ == "__main__":
    print(vista_por_capas().guardar("05a-subsistemas-interfaces.png"))
    print(vista_requeridas().guardar("05c-interfaces-requeridas.png"))
