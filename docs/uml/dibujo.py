"""Primitivas de dibujo UML para los diagramas que se trazan con Python (01a, 03, 05a, 05c, 07a, 08 y 09).

PlantUML ubica solo los elementos y, con muchas interfaces o nodos anidados, cruza las líneas. Estos diagramas
se dibujan con coordenadas fijas para que cada relación sea una línea recta o en ángulo recto que no se cruza
con otra. Usan los colores ámbar de estilo.iuml y la fuente Arial, como los diagramas de PlantUML.
Se necesita Pillow (pip install pillow) y las fuentes Arial de Windows.
"""
import os

from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
PNG = os.path.join(AQUI, "png")
S = 2  # cada unidad lógica son 2 píxeles
FUENTES = os.path.join(os.environ.get("WINDIR", "C:/Windows"), "Fonts")


def fuente(tam, estilo=""):
    archivo = {"": "arial.ttf", "b": "arialbd.ttf", "i": "ariali.ttf", "bi": "arialbi.ttf"}[estilo]
    return ImageFont.truetype(os.path.join(FUENTES, archivo), round(tam * S))


F_TITULO = fuente(16, "b")
F_SUBT = fuente(11.5)
F_EST = fuente(10.5, "i")
F_NOM = fuente(12, "b")
F_SUB = fuente(10.5)
F_ATR = fuente(10.5)
F_ETQ = fuente(11)
F_INTERFAZ = fuente(11.5)
F_PAQ = fuente(12, "b")
F_NOTA_T = fuente(11.5, "b")
F_NOTA = fuente(10.5)

TINTA = "#27272A"
GRIS = "#57534E"
TITULO = "#78350F"
LINEA = "#92400E"

PALETAS = {
    "descriptor": dict(borde="#B45309", nodo="#FFFBEB", tapa="#FEF3C7", lado="#FDE68A", entorno="#FFF7E0",
                       artefacto="#FFFFFF", ext="#FAFAF9", ext_tapa="#F5F5F4", ext_lado="#E7E5E4",
                       componente="#FFFFFF", nota="#F4F4F5", nota_borde="#A1A1AA"),
    "instancia": dict(borde="#92400E", nodo="#FEF3C7", tapa="#FDE68A", lado="#FBBF24", entorno="#FFFBEB",
                      artefacto="#FFFDF7", ext="#FAFAF9", ext_tapa="#F5F5F4", ext_lado="#E7E5E4",
                      componente="#FFFDF7", nota="#F4F4F5", nota_borde="#A1A1AA"),
}


class Lienzo:
    def __init__(self, ancho, alto, forma="descriptor"):
        self.forma = forma
        self.pal = PALETAS[forma]
        self.img = Image.new("RGB", (ancho * S, alto * S), "white")
        self.d = ImageDraw.Draw(self.img)

    # ------------------------------------------------------------------ primitivas
    def p(self, *xy):
        return [v * S for v in xy]

    def ancho(self, t, f):
        return self.d.textlength(t, font=f) / S

    def texto(self, x, y, t, f, color=TINTA, ancla="la", subrayar=False):
        self.d.text((x * S, y * S), t, font=f, fill=color, anchor=ancla)
        if subrayar:
            a = self.ancho(t, f)
            x0 = {"m": x - a / 2, "l": x, "r": x - a}[ancla[0]]
            alto = f.size / S
            base = {"a": y + alto * 1.02, "m": y + alto * 0.55, "d": y + alto * 0.12}.get(ancla[1], y + alto)
            self.d.line(self.p(x0, base, x0 + a, base), fill=color, width=max(1, round(0.9 * S)))

    def lineas_de(self, t, f, ancho_max):
        """Parte un texto en líneas que caben en ancho_max."""
        lineas, actual = [], ""
        for palabra in t.split(" "):
            prueba = (actual + " " + palabra).strip()
            if self.ancho(prueba, f) > ancho_max and actual:
                lineas.append(actual)
                actual = palabra
            else:
                actual = prueba
        lineas.append(actual)
        return lineas

    def trazos(self, a, b, color=LINEA, grosor=1.3, largo=6, hueco=4):
        (xa, ya), (xb, yb) = a, b
        total = ((xb - xa) ** 2 + (yb - ya) ** 2) ** 0.5
        if total == 0:
            return
        ux, uy = (xb - xa) / total, (yb - ya) / total
        t = 0
        while t < total:
            f = min(t + largo, total)
            self.d.line(self.p(xa + ux * t, ya + uy * t, xa + ux * f, ya + uy * f), fill=color,
                        width=round(grosor * S))
            t += largo + hueco

    def linea(self, puntos, color=LINEA, grosor=1.3):
        for a, b in zip(puntos, puntos[1:]):
            self.d.line(self.p(*a, *b), fill=color, width=round(grosor * S))

    def punta_abierta(self, punta, desde, color=LINEA):
        (xb, yb), (xa, ya) = punta, desde
        total = ((xb - xa) ** 2 + (yb - ya) ** 2) ** 0.5
        ux, uy = (xb - xa) / total, (yb - ya) / total
        for s in (1, -1):
            self.d.line(self.p(xb, yb, xb - ux * 9 - s * uy * 5.5, yb - uy * 9 + s * ux * 5.5), fill=color,
                        width=round(1.3 * S))

    def dependencia(self, puntos, etiqueta=None, pos=None, ancla="la", color=LINEA):
        """Flecha discontinua con punta abierta (dependencia, «use», «manifest», interfaz requerida)."""
        for a, b in zip(puntos, puntos[1:]):
            self.trazos(a, b, color, 1.25, 5, 4)
        self.punta_abierta(puntos[-1], puntos[-2], color)
        if etiqueta:
            for i, t in enumerate(etiqueta.split("\n")):
                self.texto(pos[0], pos[1] + i * 14, t, F_ETQ, color, ancla)

    def poligono(self, puntos, relleno, borde, discontinuo=False, grosor=1.4):
        pts = [tuple(self.p(x, y)) for x, y in puntos]
        if discontinuo:
            self.d.polygon(pts, fill=relleno)
            for a, b in zip(puntos, puntos[1:] + puntos[:1]):
                self.trazos(a, b, borde, grosor)
        else:
            self.d.polygon(pts, fill=relleno, outline=borde, width=round(grosor * S))

    def caja(self, x0, y0, x1, y1, relleno, borde=LINEA, grosor=1.3):
        self.d.rectangle(self.p(x0, y0, x1, y1), fill=relleno, outline=borde, width=round(grosor * S))

    # ------------------------------------------------------------------ títulos y nombres
    def titulo(self, t, sub=None):
        self.texto(22, 14, t, F_TITULO, TITULO)
        if sub:
            self.texto(22, 38, sub, F_SUBT, GRIS)

    def nombre(self, instancia, tipo):
        """En la forma de instancia el nombre es «instancia : Tipo» y va subrayado."""
        if self.forma == "descriptor":
            return tipo, False
        if instancia is None:
            return tipo, True
        return (f"{instancia} : {tipo}" if instancia else f": {tipo}"), True

    def encabezado(self, cx, y, est, nombre, ancho_max, sub=None):
        """Escribe «estereotipo», el nombre (en varias líneas si no cabe) y un subtítulo; devuelve la y final."""
        texto, subrayar = nombre
        if est:
            self.texto(cx, y, f"«{est}»", F_EST, GRIS, "ma")
            y += 15
        for linea in self.lineas_de(texto, F_NOM, ancho_max):
            self.texto(cx, y, linea, F_NOM, ancla="ma", subrayar=subrayar)
            y += 16
        if sub:
            for linea in sub.split("\n"):
                self.texto(cx, y + 1, linea, F_SUB, GRIS, "ma")
                y += 14
        return y

    # ------------------------------------------------------------------ elementos de diseño
    def icono_componente(self, x1, y0, borde):
        ix, iy = x1 - 19, y0 + 7
        self.d.rectangle(self.p(ix + 3, iy, ix + 13, iy + 13), fill="white", outline=borde, width=S)
        for dy in (2.5, 7.5):
            self.d.rectangle(self.p(ix, iy + dy, ix + 6, iy + dy + 3), fill="white", outline=borde, width=S)

    def subsistema(self, x0, y0, x1, y1, nombre, sub=None, est="subsystem", relleno="#FFFBEB", borde="#B45309"):
        self.caja(x0, y0, x1, y1, relleno, borde, 1.3)
        self.icono_componente(x1, y0, borde)
        alto = 15 + 16 * len(self.lineas_de(nombre, F_NOM, x1 - x0 - 44)) + (14 * len(sub.split("\n")) if sub else 0)
        self.encabezado((x0 + x1) / 2, (y0 + y1) / 2 - alto / 2 + 1, est, (nombre, False), x1 - x0 - 44, sub)

    def paquete(self, x0, y0, x1, y1, titulo, est=None, relleno="#FFFDF7", borde=LINEA, discontinuo=False,
                solo_pestana=False):
        """Paquete UML: pestaña con el nombre sobre la esquina superior izquierda.
        Con solo_pestana se vuelve a dibujar la pestaña encima de las líneas que la atraviesan."""
        ancho = self.ancho(titulo, F_PAQ) + 22
        if discontinuo:
            self.poligono([(x0, y0), (x1, y0), (x1, y1), (x0, y1)], relleno, borde, True, 1.2)
        else:
            self.caja(x0, y0 - 22, x0 + ancho, y0, relleno, borde, 1.3)
            if not solo_pestana:
                self.caja(x0, y0, x1, y1, relleno, borde, 1.3)
        self.texto(x0 + 11, y0 - 11, titulo, F_PAQ, TITULO, "lm")
        if est:
            self.texto(x0 + ancho + 8, y0 - 11, f"«{est}»", F_EST, GRIS, "lm")

    def marco(self, x0, y0, x1, y1, titulo):
        """Modelo UML: caja con el ícono del triángulo en una pestaña."""
        self.caja(x0, y0, x1, y1, "#FFFDF7", LINEA, 1.4)
        self.caja(x1 - 52, y0 - 18, x1 - 18, y0, "white", LINEA, 1.2)
        self.d.polygon([tuple(self.p(x1 - 35, y0 - 14)), tuple(self.p(x1 - 43, y0 - 4)), tuple(self.p(x1 - 27, y0 - 4))],
                       outline=LINEA, width=round(1.1 * S))
        self.texto((x0 + x1) / 2, y0 + 12, titulo, fuente(13, "b"), TITULO, "ma")

    def bola(self, cx, cy, nombre=None, pos=None, ancla="la", radio=8):
        """Interfaz provista en notación de bola."""
        self.d.ellipse(self.p(cx - radio, cy - radio, cx + radio, cy + radio), fill="white", outline=LINEA,
                       width=round(1.3 * S))
        if nombre:
            self.texto(*(pos or (cx + 12, cy - 22)), nombre, F_INTERFAZ, TINTA, ancla)

    def enchufe(self, cx, cy, desde="izquierda", radio=13):
        """Interfaz requerida en notación de enchufe, abierto hacia el lado de la bola."""
        angulos = {"izquierda": (90, 270), "derecha": (270, 90), "arriba": (180, 360), "abajo": (0, 180)}[desde]
        self.d.arc(self.p(cx - radio, cy - radio, cx + radio, cy + radio), *angulos, fill=LINEA, width=round(1.3 * S))

    # ------------------------------------------------------------------ elementos de despliegue
    def cubo(self, x0, y0, x1, y1, D, frente, tapa, lado, borde, discontinuo=False, grosor=1.4):
        self.poligono([(x0, y0 + D), (x0 + D, y0), (x1, y0), (x1 - D, y0 + D)], tapa, borde, discontinuo, grosor)
        self.poligono([(x1 - D, y0 + D), (x1, y0), (x1, y1 - D), (x1 - D, y1)], lado, borde, discontinuo, grosor)
        self.poligono([(x0, y0 + D), (x1 - D, y0 + D), (x1 - D, y1), (x0, y1)], frente, borde, discontinuo, grosor)
        return x0, y0 + D, x1 - D, y1

    def nodo(self, x0, y0, x1, y1, est, nombre, sub=None):
        q = self.pal
        f = self.cubo(x0, y0, x1, y1, 10, q["nodo"], q["tapa"], q["lado"], q["borde"])
        fin = self.encabezado((f[0] + f[2]) / 2, f[1] + 7, est, nombre, f[2] - f[0] - 16, sub)
        return f + (fin,)

    def entorno(self, x0, y0, x1, y1, nombre):
        q = self.pal
        f = self.cubo(x0, y0, x1, y1, 6, q["entorno"], q["tapa"], q["lado"], q["borde"], grosor=1.2)
        fin = self.encabezado((f[0] + f[2]) / 2, f[1] + 5, "execution environment", nombre, f[2] - f[0] - 12)
        return f + (fin,)

    def externo(self, x0, y0, x1, y1, nombre, sub=None):
        q = self.pal
        f = self.cubo(x0, y0, x1, y1, 10, q["ext"], q["ext_tapa"], q["ext_lado"], q["borde"], discontinuo=True)
        fin = self.encabezado((f[0] + f[2]) / 2, f[1] + 7, "servicio externo", nombre, f[2] - f[0] - 16, sub)
        return f + (fin,)

    def componente(self, x0, y0, x1, y1, nombre, est="component"):
        q = self.pal
        self.caja(x0, y0, x1, y1, q["componente"], q["borde"], 1.2)
        self.icono_componente(x1, y0, q["borde"])
        self.encabezado((x0 + x1 - 14) / 2, y0 + 4, est, nombre, x1 - x0 - 32)

    def artefacto(self, x0, y0, x1, y1, est, nombre, atributos=(), sub=None):
        q = self.pal
        doblez = 8
        self.poligono([(x0, y0), (x1, y0), (x1, y1 - doblez), (x1 - doblez, y1), (x0, y1)], q["artefacto"],
                      q["borde"], grosor=1.2)
        self.linea([(x1 - doblez, y1), (x1 - doblez, y1 - doblez), (x1, y1 - doblez)], q["borde"], 1.1)
        y = self.encabezado((x0 + x1) / 2, y0 + 4, est, nombre, x1 - x0 - 16, sub)
        if atributos:
            y += 3
            self.linea([(x0, y), (x1, y)], q["borde"], 1.1)
            y += 5
            for a in atributos:
                self.texto(x0 + 8, y, a, F_ATR)
                y += 14
        return y

    # ------------------------------------------------------------------ notas y leyendas
    def nota(self, x0, y0, x1, titulo, items):
        q = self.pal
        doblez = 14
        lineas = []
        for item in items:
            for i, t in enumerate(self.lineas_de(item, F_NOTA, x1 - x0 - 36)):
                lineas.append((i == 0, t))
            lineas.append(None)
        y1 = y0 + 32 + sum(14 if l else 4 for l in lineas) + 4
        self.poligono([(x0, y0), (x1 - doblez, y0), (x1, y0 + doblez), (x1, y1), (x0, y1)], q["nota"],
                      q["nota_borde"], grosor=1.2)
        self.linea([(x1 - doblez, y0), (x1 - doblez, y0 + doblez), (x1, y0 + doblez)], q["nota_borde"], 1.1)
        self.texto(x0 + 12, y0 + 10, titulo, F_NOTA_T)
        y = y0 + 32
        for l in lineas:
            if l is None:
                y += 4
                continue
            primera, t = l
            if primera:
                self.texto(x0 + 12, y, "•", F_NOTA)
            self.texto(x0 + 24, y, t, F_NOTA)
            y += 14
        return y1

    def leyenda(self, x0, y0, x1, filas):
        """Cuadro de leyenda. Cada fila es (dibujo, texto), con dibujo en 'bola', 'enchufe', 'dependencia' o 'linea'."""
        y1 = y0 + 34 + 24 * len(filas)
        self.caja(x0, y0, x1, y1, "white", "#A1A1AA", 1)
        self.texto(x0 + 12, y0 + 9, "Leyenda", F_NOTA_T)
        y = y0 + 44
        for dibujo, t in filas:
            if dibujo == "bola":
                self.linea([(x0 + 14, y), (x0 + 32, y)])
                self.bola(x0 + 40, y)
            elif dibujo == "enchufe":
                self.linea([(x0 + 14, y), (x0 + 27, y)])
                self.enchufe(x0 + 40, y, "derecha")
            elif dibujo == "dependencia":
                self.dependencia([(x0 + 14, y), (x0 + 52, y)])
            elif dibujo == "linea":
                self.linea([(x0 + 14, y), (x0 + 52, y)])
            self.texto(x0 + 64, y, t, F_NOTA, ancla="lm")
            y += 24
        return y1

    def guardar(self, nombre):
        ruta = os.path.join(PNG, nombre)
        self.img.save(ruta, dpi=(200, 200))
        return ruta
