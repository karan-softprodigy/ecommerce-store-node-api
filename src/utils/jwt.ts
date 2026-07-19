import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

export interface AuthTokenPayload {
  sub: string;
  role: 'admin' | 'customer';
}

export function signToken(payload: AuthTokenPayload): string {
  return jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
}

export function verifyToken(token: string): AuthTokenPayload {
  return jwt.verify(token, config.jwt.secret) as AuthTokenPayload;
}
