import type { NextConfig } from "next";

const desarrollo = process.env.NODE_ENV === "development";

/** Origen de la API (Render en producción, localhost:4000 en local): la única a la que el navegador llama. */
const origenApi = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").origin;

/**
 * Política de contenido (CSP) sin nonces, como recomienda la guía de Next.js para páginas estáticas:
 * - scripts y estilos solo del propio sitio ('unsafe-inline' lo necesita Next.js para hidratar la página);
 * - imágenes del sitio y de cualquier dirección https (el administrador registra imágenes de otros sitios);
 * - fetch solo a la API;
 * - nadie puede mostrar la tienda dentro de un iframe (frame-ancestors 'none').
 * En desarrollo, `next dev` además necesita 'unsafe-eval' y su conexión ws de recarga.
 */
const politicaDeContenido = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${desarrollo ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  `connect-src 'self' ${origenApi}${desarrollo ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(desarrollo ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const nextConfig: NextConfig = {
  // Sin «x-powered-by: Next.js».
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: politicaDeContenido },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
