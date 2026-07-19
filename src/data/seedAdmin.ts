import bcrypt from 'bcryptjs';
import { config } from '../config/env.js';
import { createUser, findUserByEmail } from '../modules/users/users.repository.js';
import { logger } from '../utils/logger.js';

export async function seedAdminUser() {
  const existing = findUserByEmail(config.seedAdmin.email);
  if (existing) return;

  const passwordHash = await bcrypt.hash(config.seedAdmin.password, 10);
  createUser({
    name: 'Demo Admin',
    email: config.seedAdmin.email,
    passwordHash,
    role: 'admin'
  });

  logger.info('Seeded demo admin account', { email: config.seedAdmin.email });
}
