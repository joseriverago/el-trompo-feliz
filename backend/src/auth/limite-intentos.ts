import { ThrottlerModule } from '@nestjs/throttler';

/** Intentos de registro e inicio de sesión permitidos por cliente en cada minuto. */
export const LIMITE_INTENTOS = 5;
export const VENTANA_MS = 60_000;
export const DEMASIADOS_INTENTOS =
  'Demasiados intentos. Espera un minuto e inténtalo de nuevo.';

interface PeticionConIp {
  headers?: Record<string, string | string[] | undefined>;
  ip?: string;
}

/**
 * IP del cliente para contar sus intentos. En Render la API está detrás de Cloudflare, que envía
 * la IP real en cf-connecting-ip y la reemplaza si el cliente intenta falsificarla. En local, sin
 * Cloudflare, se usa la IP de la conexión.
 */
export function ipDelCliente(peticion: PeticionConIp): string {
  const cabecera =
    peticion.headers?.['cf-connecting-ip'] ??
    peticion.headers?.['true-client-ip'];
  const ip = Array.isArray(cabecera) ? cabecera[0] : cabecera;
  return ip?.trim() || peticion.ip || 'desconocida';
}

/**
 * Límite de intentos para /auth: frena a quien prueba contraseñas sin parar. Pasado el límite,
 * la API responde 429 con DEMASIADOS_INTENTOS. Lo aplica ThrottlerGuard en AuthController.
 */
export function moduloLimiteIntentos() {
  return ThrottlerModule.forRoot({
    throttlers: [{ ttl: VENTANA_MS, limit: LIMITE_INTENTOS }],
    errorMessage: DEMASIADOS_INTENTOS,
    getTracker: (peticion) => ipDelCliente(peticion as PeticionConIp),
  });
}
