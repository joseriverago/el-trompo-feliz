"""Diagramas de despliegue de El Trompo Feliz en forma de descriptor (08) y de instancia (09).

Notación: nodos «device» en 3D con «execution environment» anidados, componentes junto a la biblioteca que los
manifiesta, artefactos «executable», «library», «file», «script», «schema» y «source», «deployment spec» con sus
atributos (tipos en el descriptor y valores en la instancia), «servicio externo» con borde discontinuo,
estereotipos de protocolo en los enlaces y multiplicidades en los enlaces de los clientes.
Los valores de la instancia son los de producción (paneles de Vercel, Render y Neon, y cabeceras de respuesta:
x-vercel-id gru1::iad1, server: cloudflare). Ningún diagrama muestra secretos: solo nombres de variables.
Uso: python despliegue.py
"""
from dibujo import F_ETQ, GRIS, Lienzo, LINEA


def alto_artefacto(c, nombre, sub=None, ancho=200, atributos=0):
    lineas = len(c.lineas_de(nombre, c_fuente_nombre(), ancho - 16))
    return 8 + 15 + 16 * lineas + (14 * len(sub.split("\n")) if sub else 0) + (8 + 14 * atributos if atributos else 0) + 6


def c_fuente_nombre():
    from dibujo import F_NOM
    return F_NOM


def dibujar(forma):
    c = Lienzo(1500, 1140, forma)
    n = c.nombre
    inst = forma == "instancia"

    if inst:
        c.titulo("Despliegue (instancia) · producción de El Trompo Feliz",
                 "Configuración publicada: tienda en Vercel (gru1 e iad1), API en Render (Virginia) y base de datos en Neon (us-east-1)")
    else:
        c.titulo("Despliegue (descriptor) · nodos, entornos de ejecución, artefactos y protocolos",
                 "El Trompo Feliz · tienda en Vercel, API en Render y base de datos en Neon")

    # ---------------------------------------------------------------- clientes
    for y0, (instancia, tipo, entorno) in zip((88, 258), [("pcCliente", "PC del cliente", "Navegador web"),
                                                          ("celCliente", "Smartphone", "Navegador móvil")]):
        f = c.nodo(30, y0, 230, y0 + 125, "device", n(instancia, tipo))
        c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", entorno))

    # ---------------------------------------------------------------- red de borde de Vercel
    f = c.nodo(330, 80, 640, 440, "device", n("gru1", "Red de borde de Vercel (CDN)"),
               "São Paulo · atiende las visitas desde Perú" if inst else None)
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", "Vercel Edge Network"))
    y = e[4] + 6
    c.artefacto(e[0] + 12, y, e[2] - 12, y + 58, "file", (("páginas prerenderizadas"), inst),
                sub="/, /carrito, /registro, /iniciar-sesion, /comprar")
    y += 66
    c.artefacto(e[0] + 12, y, e[2] - 12, y + 58, "file", (".next/static", inst), sub="bundles JS y CSS")
    y += 66
    mitad = (e[0] + e[2]) / 2
    c.componente(e[0] + 12, y, mitad - 4, y + 60, n("", "Mitigación DDoS"))
    c.componente(mitad + 4, y, e[2] - 12, y + 60, n("", "TLS automático"))

    # ---------------------------------------------------------------- servidor web (Vercel)
    f = c.nodo(730, 80, 1130, 440, "device", n("iad1", "Servidor web (Vercel)"),
               "Washington D. C. (EE. UU. este)" if inst else None)
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", "Vercel Functions (Node.js 24)"))
    y = e[4] + 6
    c.componente(e[0] + 12, y, e[0] + 150, y + 56, n("", "Frontend web"))
    c.artefacto(e[0] + 162, y, e[2] - 12, y + 72, "executable", (".next/server", inst),
                sub="rutas dinámicas /juguetes/[id]\ny /pedidos/[numero]/pago")
    atr = (["rootDirectory = frontend", "framework = nextjs", "nodeVersion = 24.x",
            "dominio = el-trompo-feliz-jrivera.vercel.app", "NEXT_PUBLIC_API_URL =",
            "    https://el-trompo-feliz-api.onrender.com"] if inst else
           ["rootDirectory : String", "framework : String", "nodeVersion : String", "dominio : String",
            "NEXT_PUBLIC_API_URL : URL"])
    spec_y = y + 86
    c.artefacto(e[0] + 12, spec_y, e[2] - 12, e[3] - 10, "deployment spec", ((": proyecto Vercel" if inst else "proyecto Vercel"), inst), atr)
    xs = e[0] + 162 + (e[2] - 12 - e[0] - 162) / 2
    c.dependencia([(xs, spec_y), (xs, y + 72)])

    # ---------------------------------------------------------------- red de borde de Render
    f = c.nodo(330, 540, 640, 735, "device", n("cloudflare", "Red de borde de Render"))
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", "Cloudflare (proxy TLS)"))
    y = e[4] + 6
    mitad = (e[0] + e[2]) / 2
    c.componente(e[0] + 12, y, mitad - 4, y + 60, n("", "Mitigación DDoS"))
    c.componente(mitad + 4, y, e[2] - 12, y + 60, n("", "TLS automático"))

    # ---------------------------------------------------------------- servidor de aplicaciones (Render)
    f = c.nodo(730, 470, 1130, 1120, "device", n("el-trompo-feliz-api", "Servidor de aplicaciones (Render)"),
               "el-trompo-feliz-api.onrender.com" if inst else None)
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", "Web Service (Node.js 24)"))
    filas = [("Catálogo", "dist/juguetes/ · dist/categorias/"), ("Usuarios y autenticación", "dist/usuarios/ · dist/auth/"),
             ("Carrito", "dist/carrito/"), ("Pedidos", "dist/pedidos/"), ("Pagos", "dist/pagos/")]
    y = e[4] + 6
    xc = e[0] + 12 + 168
    for comp, lib in filas:
        c.componente(e[0] + 12, y, xc, y + 50, n("", comp))
        c.artefacto(xc + 10, y, e[2] - 12, y + 50, "library", (lib, inst))
        y += 58
    c.artefacto(e[0] + 12, y, xc, y + 58, "executable", ("dist/main.js", inst), sub="AppModule · start:prod")
    main_inf = y + 58
    y += 72
    atr = (["rootDirectory = backend", "buildCommand = npm ci && npm run build", "startCommand = npm run start:prod",
            "healthCheckPath = /", "plan = Free", "region = Virginia (US East)",
            "variables = DATABASE_URL, FRONTEND_URL, JWT_SECRET"] if inst else
           ["rootDirectory : String", "buildCommand : String", "startCommand : String", "healthCheckPath : String",
            "plan : String", "region : String", "variables : DATABASE_URL, FRONTEND_URL, JWT_SECRET"])
    c.artefacto(e[0] + 12, y, e[2] - 12, e[3] - 10, "deployment spec", ((": servicio Render" if inst else "servicio Render"), inst), atr)
    c.dependencia([(e[0] + 96, y), (e[0] + 96, main_inf)])

    # ---------------------------------------------------------------- GitHub y PC del equipo
    f = c.externo(1230, 80, 1480, 225, n("github.com", "GitHub"))
    c.artefacto(f[0] + 14, f[4] + 6, f[2] - 12, f[4] + 64, "source",
                (("joseriverago/el-trompo-feliz" if inst else "repositorio el-trompo-feliz"), inst), sub="rama main")
    f = c.nodo(1230, 275, 1480, 460, "device", n("pcEquipo", "PC del equipo (desarrollo)"))
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[3] - 10, n("", "Node.js 24"))
    c.artefacto(e[0] + 10, e[4] + 4, e[2] - 10, e[4] + 62, "script", ("preparar-base-de-datos.js", inst),
                sub="npm run db:preparar")

    # ---------------------------------------------------------------- servidor de base de datos (Neon)
    f = c.nodo(1230, 560, 1480, 900, "device", n("trompo-feliz", "Servidor de BD (Neon)"),
               "AWS us-east-1 (N. Virginia)" if inst else None)
    e = c.entorno(f[0] + 12, f[4] + 4, f[2] - 10, f[4] + 78, n("", "Pooler de conexiones (PgBouncer)"))
    pooler_y = (e[1] + e[3]) / 2
    e = c.entorno(f[0] + 12, f[4] + 88, f[2] - 10, f[3] - 10, n("", "PostgreSQL 18.7" if inst else "PostgreSQL 18"))
    c.artefacto(e[0] + 10, e[4] + 4, e[2] - 10, e[3] - 12, "schema", ("trompo_feliz", inst),
                sub="8 tablas: categorias, juguetes,\nusuarios, carritos, items_carrito,\npedidos, detalles_pedido, pagos")

    # ---------------------------------------------------------------- nota de seguridad
    c.nota(20, 770, 300, "Seguridad del despliegue", [
        "HTTPS con TLS en todos los enlaces; Vercel y Render emiten los certificados.",
        "Vercel y Cloudflare, delante de Render, mitigan los ataques DDoS.",
        "El JWT viaja en la cabecera Authorization: JwtAuthGuard lo valida y RolesGuard exige el rol ADMINISTRADOR.",
        "CORS: la API solo acepta el origen de FRONTEND_URL.",
        "Contraseñas cifradas con bcrypt; la conexión a Neon exige TLS (sslmode=verify-full).",
        "Los secretos solo están en el panel de Render; el repositorio guarda sus nombres en .env.example.",
    ])

    # ---------------------------------------------------------------- enlaces
    # navegadores → red de borde de Vercel
    for y in (155, 325):
        c.linea([(230, y), (330, y)])
        c.etiqueta = None
        c.texto(280, y - 18, "«HTTPS»", F_ETQ, LINEA, "ma")
        if not inst:
            c.texto(236, y + 4, "0..*", F_ETQ, LINEA, "la")
            c.texto(326, y + 4, "1..*", F_ETQ, LINEA, "ra")
    # navegadores → red de borde de Render (el navegador llama a la API directamente)
    c.linea([(30, 135), (14, 135), (14, 620), (330, 620)])
    c.linea([(30, 305), (14, 305)])
    c.texto(30, 584, "«HTTPS + JSON»", F_ETQ, LINEA)
    c.texto(30, 600, "Authorization: Bearer JWT · CORS" if inst else "JWT en Authorization · CORS", F_ETQ, LINEA)
    if not inst:
        c.texto(326, 624, "1..*", F_ETQ, LINEA, "ra")
        c.texto(20, 624, "0..*", F_ETQ, LINEA, "la")
    # red de borde de Vercel → servidor web
    c.linea([(640, 250), (730, 250)])
    c.texto(685, 216, "«HTTPS»", F_ETQ, LINEA, "ma")
    c.texto(685, 232, "rutas dinámicas", F_ETQ, LINEA, "ma")
    # red de borde de Render → servidor de aplicaciones
    c.linea([(640, 640), (730, 640)])
    c.texto(685, 622, "«HTTPS»", F_ETQ, LINEA, "ma")
    # servidor de aplicaciones → base de datos (pooler)
    c.linea([(1130, pooler_y), (1242, pooler_y)])
    c.texto(1180, pooler_y - 34, "«SQL sobre TLS»", F_ETQ, LINEA, "ma")
    c.texto(1180, pooler_y - 18, "pg · TypeORM", F_ETQ, LINEA, "ma")
    # GitHub → servidor web y servidor de aplicaciones (despliegue automático)
    c.linea([(1230, 150), (1130, 150)])
    c.texto(1180, 116, "«HTTPS»", F_ETQ, LINEA, "ma")
    c.texto(1180, 132, "webhook", F_ETQ, LINEA, "ma")
    c.linea([(1230, 195), (1180, 195), (1180, 520), (1130, 520)])
    c.texto(1174, 449, "«HTTPS» webhook", F_ETQ, LINEA, "ra")
    # PC del equipo → GitHub y → base de datos
    c.linea([(1350, 275), (1350, 225)])
    c.texto(1358, 238, "«HTTPS» git push", F_ETQ, LINEA)
    c.linea([(1350, 460), (1350, 560)])
    c.texto(1358, 488, "«SQL sobre TLS»", F_ETQ, LINEA)
    c.texto(1358, 504, "db:preparar", F_ETQ, LINEA)
    return c


if __name__ == "__main__":
    print(dibujar("descriptor").guardar("08-despliegue-descriptor.png"))
    print(dibujar("instancia").guardar("09-despliegue-instancia.png"))
