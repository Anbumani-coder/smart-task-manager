export interface User {
  id: string
  email: string
  name: string
  avatarInitials: string
  createdAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export interface LoginCredentials {
  email: string
  password: string
}
