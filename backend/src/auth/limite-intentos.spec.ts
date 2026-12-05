import { type INestApplication, UnauthorizedException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AuthController } from './auth.controller.js';
import { AuthService, CREDENCIALES_INCORRECTAS } from './auth.service.js';
import {
  DEMASIADOS_INTENTOS,
  LIMITE_INTENTOS,
  ipDelCliente,
  moduloLimiteIntentos,
} from './limite-intentos.js';

describe('ipDelCliente', () => {
  it('usa la IP que envía Cloudflare (cf-connecting-ip)', () => {
    expect(
      ipDelCliente({
        headers: { 'cf-connecting-ip': ' 190.12.3.4 ' },
        ip: '10.0.0.1',
      }),
    ).toBe('190.12.3.4');
  });

  it('sin Cloudflare usa la IP de la conexión', () => {
    expect(ipDelCliente({ headers: {}, ip: '127.0.0.1' })).toBe('127.0.0.1');
  });
});

describe('Límite de intentos en /auth', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const modulo = await Test.createTestingModule({
      imports: [moduloLimiteIntentos()],
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            iniciarSesion: () =>
              Promise.reject(
                new UnauthorizedException(CREDENCIALES_INCORRECTAS),
              ),
          },
        },
      ],
    }).compile();
    app = modulo.createNestApplication();
    await app.init();
  });

  afterEach(() => app.close());

  const intentar = (ip: string) =>
    request(app.getHttpServer())
      .post('/auth/inicio-sesion')
      .set('cf-connecting-ip', ip)
      .send({ correo: 'nadie@ejemplo.com', contrasena: 'incorrecta' });

  it(`tras ${LIMITE_INTENTOS} intentos en un minuto responde 429 «Demasiados intentos»`, async () => {
    for (let i = 0; i < LIMITE_INTENTOS; i++) {
      await intentar('190.12.3.4').expect(401);
    }

    const bloqueado = await intentar('190.12.3.4').expect(429);
    expect(bloqueado.body.message).toBe(DEMASIADOS_INTENTOS);
  });

  it('cuenta los intentos de cada cliente por separado', async () => {
    for (let i = 0; i < LIMITE_INTENTOS; i++) {
      await intentar('190.12.3.4').expect(401);
    }

    await intentar('200.48.5.6').expect(401);
  });
});
