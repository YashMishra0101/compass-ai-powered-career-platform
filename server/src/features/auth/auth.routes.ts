import { Router } from 'express';
import { prisma } from '../../db.ts';
import { Prisma } from '../../generated/prisma/client.ts';
import { hashPassword, verifyPassword } from './passwords.ts';
import { createHash, randomBytes } from 'node:crypto';

export const authRouter = Router();

authRouter.post('/register', async (request, response) => {
  const body: unknown = request.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    response.status(400).json({ error: 'Send registration details as a JSON object.' });
    return;
  }

  const { email, password, firstName, lastName } = body as Record<string, unknown>;
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const cleanFirstName = typeof firstName === 'string' ? firstName.trim() : '';
  const cleanLastName = typeof lastName === 'string' ? lastName.trim() : '';

  if (
    normalizedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
    typeof password !== 'string' ||
    password.length < 15 ||
    password.length > 128 ||
    !cleanFirstName ||
    cleanFirstName.length > 80 ||
    (lastName !== undefined && typeof lastName !== 'string') ||
    cleanLastName.length > 80
  ) {
    response.status(400).json({
      error:
        'Enter a valid email, a first name, and a password of 15 to 128 characters. Names can be up to 80 characters.',
    });
    return;
  }

  const passwordHash = await hashPassword(password);

  try {
    await prisma.user.create({
      data: {
        email: normalizedEmail,
        firstName: cleanFirstName,
        lastName: cleanLastName || null,
        passwordHash,
      },
      select: { id: true },
    });
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002')) {
      throw error;
    }
  }

  response.status(200).json({
    message: 'If registration succeeded, you can now sign in.',
  });
});

const isProduction = process.env.NODE_ENV === 'production';
const appOrigin = process.env.APP_ORIGIN ?? (isProduction ? undefined : 'http://localhost:5173');
const sessionLifetimeMs = 30 * 24 * 60 * 60 * 1000; // 30 days

authRouter.post('/login', async (request, response) => {
  response.set('Cache-Control', 'no-store');

  if (!appOrigin || request.get('Origin') !== appOrigin) {
    response.status(403).json({ error: 'Request origin is not allowed.' });
    return;
  }

  const body: unknown = request.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    response.status(400).json({ error: 'Send sign-in details as a JSON object.' });
    return;
  }

  const { email, password } = body as Record<string, unknown>;
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (
    normalizedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
    typeof password !== 'string' ||
    password.length === 0 ||
    password.length > 128
  ) {
    response.status(400).json({ error: 'Enter a valid email and password.' });
    return;
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
    select: { id: true, passwordHash: true },
  });

  const matches = await verifyPassword(password, user?.passwordHash ?? null);

  if (!user || !matches) {
    response.status(401).json({ error: 'Invalid email or password.' });
    return;
  }

  const token = randomBytes(32).toString('hex');
  const tokenHash = createHash('sha256').update(token).digest('hex');

  await prisma.session.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt: new Date(Date.now() + sessionLifetimeMs),
    },
  });

  response.cookie('compass_session', token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: sessionLifetimeMs,
  });

  response.status(204).end();
});
