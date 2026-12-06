import { jwtVerify, SignJWT, type JWTPayload } from 'jose';

export interface JwtPayload extends JWTPayload {
  sub: string;
}

export function getJwtConfig() {
  return {
    algorithm: ALGORITHM,
    expiresIn: EXPIRES_IN,
  };
}

const ALGORITHM = 'HS256';
const EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '15m';

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw Error('JWT_SECRET environment variable is not set');
  }
  const key = new TextEncoder().encode(secret);
  if (key.length < 32) {
    throw Error('JWT_SECRET must be at least 32 bytes');
  }
  return key;
}

export async function generateToken(payload: JwtPayload): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALGORITHM })
    .setIssuedAt()
    .setExpirationTime(EXPIRES_IN)
    .sign(getSecret());
}

/** Returns the payload if the token is valid, otherwise null. */
export async function validateToken(token: string): Promise<JwtPayload | null> {
  const secret = getSecret();
  try {
    const { payload } = await jwtVerify<JwtPayload>(token, secret, {
      algorithms: [ALGORITHM],
    });
    return payload;
  } catch {
    return null;
  }
}
