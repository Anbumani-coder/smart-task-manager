import type { User, LoginCredentials } from '@/types'
import { storage, STORAGE_KEYS } from '@/lib/storage'
import { generateId, getInitials } from '@/lib/utils'

export const authStore = {
  getUser(): User | null {
    return storage.get<User | null>(STORAGE_KEYS.USER, null)
  },

  login(credentials: LoginCredentials): User {
    const name = credentials.email.split('@')[0]
      .replace(/[._]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())

    const user: User = {
      id: generateId(),
      email: credentials.email,
      name,
      avatarInitials: getInitials(name),
      createdAt: new Date().toISOString(),
    }
    storage.set(STORAGE_KEYS.USER, user)
    return user
  },

  logout(): void {
    storage.remove(STORAGE_KEYS.USER)
  },

  isAuthenticated(): boolean {
    return this.getUser() !== null
  },
}
