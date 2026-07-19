import { describe, expect, it } from 'vitest';
import { loginUser, registerUser } from '../src/modules/auth/auth.service.js';
import { AppError } from '../src/utils/AppError.js';

describe('auth service', () => {
  it('registers a new user and returns a token', async () => {
    const result = await registerUser({
      name: 'Test User',
      email: `test-${Date.now()}@example.com`,
      password: 'supersecret1'
    });

    expect(result.user.role).toBe('customer');
    expect(typeof result.token).toBe('string');
    expect(result.token.length).toBeGreaterThan(10);
  });

  it('rejects registration with a duplicate email', async () => {
    const email = `duplicate-${Date.now()}@example.com`;
    await registerUser({ name: 'First', email, password: 'supersecret1' });

    await expect(registerUser({ name: 'Second', email, password: 'supersecret1' })).rejects.toThrowError(
      AppError
    );
  });

  it('logs in with correct credentials', async () => {
    const email = `login-${Date.now()}@example.com`;
    await registerUser({ name: 'Login User', email, password: 'correct-password' });

    const result = await loginUser({ email, password: 'correct-password' });
    expect(result.user.email).toBe(email);
  });

  it('rejects login with an incorrect password', async () => {
    const email = `wrongpass-${Date.now()}@example.com`;
    await registerUser({ name: 'Wrong Pass User', email, password: 'correct-password' });

    await expect(loginUser({ email, password: 'incorrect-password' })).rejects.toThrowError(AppError);
  });
});
