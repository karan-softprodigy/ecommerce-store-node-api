import { AppError } from '../../utils/AppError.js';
import { findUserById, listUsers, updateUserRole, type User, type UserRole } from './users.repository.js';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export function toPublicUser(user: User): PublicUser {
  const { id, name, email, role, createdAt } = user;
  return { id, name, email, role, createdAt };
}

export function getAllUsers(): PublicUser[] {
  return listUsers().map(toPublicUser);
}

export function getUserOrThrow(id: string): PublicUser {
  const user = findUserById(id);
  if (!user) throw AppError.notFound('User');
  return toPublicUser(user);
}

export function changeUserRole(id: string, role: UserRole): PublicUser {
  const updated = updateUserRole(id, role);
  if (!updated) throw AppError.notFound('User');
  return toPublicUser(updated);
}
