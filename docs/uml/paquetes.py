"""Diagramas de paquetes de El Trompo Feliz: paquetes de casos de uso (01a) y paquetes de análisis por capas (03).

Se dibujan con coordenadas fijas para que todas las dependencias sean líneas rectas que no se cruzan, con su
estereotipo («import» o «access») y lo que usan. Los paquetes y sus clases son los de los diagramas 01b a 01f y
02a a 02c.
Uso: python paquetes.py
"""
from dibujo import F_ETQ, F_NOM, GRIS, Lienzo, LINEA, TINTA, TITULO, fuente

F_LISTA = fuente(11.5)
F_LISTA_B = fuente(11.5, "b")
F_INSIGNIA = fuente(10.5)
F_CAPA = fuente(12.5, "b")
INSIGNIAS = {"B": "#BFDBFE", "C": "#FED7AA", "E": "#BBF7D0"}


def etiqueta(c, x, y, lineas, ancla="la"):
    for i, t in enumerate(lineas):
        c.texto(x, y + i * 15, t, F_ETQ, LINEA, ancla)


def lista_casos(c, x, y, casos):
    """Escribe «CU-xx Nombre» con el identificador en negrita."""
    for i, (cu, nombre) in enumerate(casos):
        c.texto(x, y + i * 19, cu, F_LISTA_B)
        c.texto(x + c.ancho(cu, F_LISTA_B) + 6, y + i * 19, nombre, F_LISTA)


def lista_clases(c, x, y, clases):
    """Escribe «± [B|C|E] Clase», como en las clases de análisis."""
    for i, (vis, tipo, nombre) in enumerate(clases):
        yy = y + i * 19
        c.texto(x, yy, vis, F_LISTA_B)
        c.d.rounded_rectangle(c.p(x + 14, yy - 1, x + 28, yy + 15), radius=3, fill=INSIGNIAS[tipo])
        c.texto(x + 21, yy + 7, tipo, F_INSIGNIA, TINTA, "mm")
        cursiva = nombre.startswith("/")
        c.texto(x + 34, yy, nombre.strip("/"), fuente(11.5, "i") if cursiva else F_LISTA)
        if cursiva:
            c.texto(x + 34 + c.ancho(nombre.strip("/"), fuente(11.5, "i")) + 4, yy, "{abstract}", F_LISTA)


def capa(c, x0, y0, x1, y1, titulo):
    c.poligono([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], "#FFFDF7", "#D6B98C", discontinuo=True, grosor=1.2)
    c.texto((x0 + x1) / 2, y0 + 10, titulo, F_CAPA, TITULO, "ma")


def paquetes_casos_de_uso():
    c = Lienzo(1400, 700)
    c.titulo("Casos de uso (1/6) · Paquetes del modelo de casos de uso",
             "El Trompo Feliz · un paquete importa a otro cuando uno de sus casos de uso incluye un caso de uso del otro")

    paquetes = [
        (40, 120, 400, 240, "Carrito", [("CU-07", "Agregar producto al carrito"), ("CU-08", "Gestionar carrito")]),
        (520, 120, 880, 240, "Compra y pedidos", [("CU-09", "Realizar compra"), ("CU-10", "Procesar pago simulado"),
                                                   ("CU-11", "Consultar mis pedidos")]),
        (1000, 120, 1360, 240, "Administración", [("CU-12", "Gestionar productos"), ("CU-13", "Gestionar categorías"),
                                                  ("CU-14", "Actualizar stock"), ("CU-15", "Gestionar pedidos")]),
        (520, 430, 880, 550, "Cuentas", [("CU-04", "Registrarse"), ("CU-05", "Iniciar sesión"), ("CU-06", "Cerrar sesión")]),
        (1000, 430, 1360, 550, "Catálogo", [("CU-01", "Consultar catálogo"), ("CU-02", "Ver detalle de juguete"),
                                            ("CU-03", "Buscar y filtrar juguetes")]),
    ]
    for x0, y0, x1, y1, nombre, casos in paquetes:
        c.paquete(x0, y0, x1, y1, nombre, relleno="#FFFBEB")
        alto = 19 * len(casos)
        lista_casos(c, x0 + 24, (y0 + y1) / 2 - alto / 2 + 2, casos)

    # «import» hacia Cuentas: todos los casos de uso con sesión incluyen CU-05
    c.dependencia([(220, 240), (220, 340), (600, 340), (600, 430)])
    etiqueta(c, 230, 262, ["«import»", "CU-07 y CU-08", "incluyen CU-05"])
    c.dependencia([(700, 240), (700, 430)])
    etiqueta(c, 710, 262, ["«import»", "CU-09 y CU-11", "incluyen CU-05"])
    c.dependencia([(1180, 240), (1180, 340), (800, 340), (800, 430)])
    etiqueta(c, 1190, 262, ["«import»", "CU-12 a CU-15", "incluyen CU-05"])

    c.nota(40, 590, 1360, "Cómo se lee", [
        "Flecha discontinua «import»: los casos de uso del paquete de origen incluyen un caso de uso del paquete de destino; "
        "aquí, todos los que exigen sesión incluyen CU-05 Iniciar sesión. Catálogo no depende de ningún paquete.",
    ])
    return c


def paquetes_analisis():
    c = Lienzo(1100, 1560)
    c.titulo("Diagrama de paquetes de análisis organizado por capas",
             "El Trompo Feliz · cada dependencia indica las clases públicas que usa")

    capa(c, 30, 80, 1070, 1000, "CAPA ESPECÍFICA DE LA APLICACIÓN")
    capa(c, 30, 1050, 1070, 1400, "CAPA DE DOMINIO DEL NEGOCIO")

    paquetes = [
        (80, 150, 430, 290, "Pagos", [("−", "B", "PantallaPago"), ("−", "C", "ControlPago"), ("−", "E", "Pago")]),
        (620, 150, 1020, 370, "Administración", [("−", "B", "PantallaAdminJuguetes"), ("−", "B", "PantallaAdminCategorias"),
                                                  ("−", "B", "PantallaInventario"), ("−", "B", "PantallaAdminPedidos"),
                                                  ("−", "C", "ControlAdminCatalogo"), ("−", "C", "ControlAdminPedidos")]),
        (80, 470, 430, 690, "Pedidos", [("+", "E", "Pedido"), ("+", "E", "DetallePedido"), ("+", "E", "DatosEntrega"),
                                         ("−", "C", "ControlPedidos"), ("−", "B", "PantallaCheckout"),
                                         ("−", "B", "PantallaMisPedidos")]),
        (80, 790, 430, 950, "Carrito", [("+", "E", "Carrito"), ("+", "E", "ItemCarrito"), ("−", "C", "ControlCarrito"),
                                         ("−", "B", "PantallaCarrito")]),
        (80, 1120, 430, 1370, "Usuarios", [("+", "E", "/Usuario/"), ("+", "E", "Cliente"), ("−", "E", "Administrador"),
                                            ("−", "C", "ControlCuentas"), ("−", "B", "PantallaRegistro"),
                                            ("−", "B", "PantallaInicioSesion"), ("−", "B", "EncabezadoTienda")]),
        (620, 1120, 1020, 1330, "Catálogo", [("+", "E", "Juguete"), ("+", "E", "Categoria"), ("−", "C", "ControlCatalogo"),
                                              ("−", "B", "PantallaCatalogo"), ("−", "B", "PantallaDetalleJuguete")]),
    ]
    for x0, y0, x1, y1, nombre, clases in paquetes:
        c.paquete(x0, y0, x1, y1, nombre, relleno="#FFFBEB")
        alto = 19 * len(clases)
        lista_clases(c, x0 + 40, (y0 + y1) / 2 - alto / 2 + 2, clases)

    # dependencias: verticales u horizontales, sin cruces
    c.dependencia([(250, 290), (250, 470)])
    etiqueta(c, 260, 360, ["«access»", "Pedido"])
    c.dependencia([(680, 370), (680, 420), (380, 420), (380, 470)])
    etiqueta(c, 440, 386, ["«access»", "Pedido, DatosEntrega"])
    c.dependencia([(250, 690), (250, 790)])
    etiqueta(c, 260, 722, ["«import»", "Carrito, ItemCarrito"])
    c.dependencia([(250, 950), (250, 1120)])
    etiqueta(c, 260, 1010, ["«import»", "Cliente"])
    c.dependencia([(430, 870), (760, 870), (760, 1120)])
    etiqueta(c, 450, 836, ["«import»", "Juguete"])
    c.dependencia([(900, 370), (900, 1120)])
    etiqueta(c, 910, 700, ["«access»", "Juguete, Categoria"])

    c.nota(30, 1420, 1070, "Cómo se lee", [
        "B frontera · C control · E entidad. + clase pública (la usan otros paquetes) · − clase privada (solo la usa su paquete).",
        "«import» es transitivo: Carrito importa Juguete y Cliente, y Pedidos, al importar Carrito, también los ve; por eso el "
        "pedido copia el precio del juguete y pertenece a un cliente sin otra dependencia.",
        "«access» no es transitivo: Pagos y Administración usan las clases públicas de Pedidos (y las que Pedidos importa, como "
        "Juguete para descontar el stock) sin volverlas visibles para otros paquetes. Las dependencias no forman ciclos.",
    ])
    return c


if __name__ == "__main__":
    print(paquetes_casos_de_uso().guardar("01a-paquetes-casos-de-uso.png"))
    print(paquetes_analisis().guardar("03-paquetes.png"))
