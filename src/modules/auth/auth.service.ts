import bcrypt from 'bcryptjs';
import { AppError } from '../../utils/AppError.js';
import { signToken } from '../../utils/jwt.js';
import { createUser, findUserByEmail } from '../users/users.repository.js';
import { toPublicUser, type PublicUser } from '../users/users.service.js';

const SALT_ROUNDS = 10;

interface AuthResult {
  user: PublicUser;
  token: string;
}

export async function registerUser(input: { name: string; email: string; password: string }): Promise<AuthResult> {
  const existing = findUserByEmail(input.email);
  if (existing) {
    throw AppError.conflict('An account with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);
  const user = createUser({ name: input.name, email: input.email, passwordHash, role: 'customer' });

  return { user: toPublicUser(user), token: signToken({ sub: user.id, role: user.role }) };
}

export async function loginUser(input: { email: string; password: string }): Promise<AuthResult> {
  const user = findUserByEmail(input.email);
  if (!user) throw AppError.unauthorized('Invalid email or password.');

  const passwordMatches = await bcrypt.compare(input.password, user.passwordHash);
  if (!passwordMatches) throw AppError.unauthorized('Invalid email or password.');

  return { user: toPublicUser(user), token: signToken({ sub: user.id, role: user.role }) };
}
