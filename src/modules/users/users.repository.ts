import crypto from 'node:crypto';

export type UserRole = 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}

// In-memory "table". Swapping this module for a real database means
// re-implementing these functions against Prisma/Mongoose/etc. — nothing
// outside this file needs to change.
const users: User[] = [];

export function findUserByEmail(email: string): User | undefined {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

export function listUsers(): User[] {
  return [...users];
}

export function createUser(data: Pick<User, 'name' | 'email' | 'passwordHash' | 'role'>): User {
  const user: User = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...data
  };
  users.push(user);
  return user;
}

export function updateUserRole(id: string, role: UserRole): User | undefined {
  const user = findUserById(id);
  if (!user) return undefined;
  user.role = role;
  return user;
}
