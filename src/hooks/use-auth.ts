import { useCallback } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { authStore } from '@/store/auth.store'
import type { LoginCredentials } from '@/types'

const AUTH_KEY = ['auth'] as const

export function useAuth() {
  const qc = useQueryClient()

  const { data: user } = useQuery({
    queryKey: AUTH_KEY,
    queryFn: () => authStore.getUser(),
    staleTime: Infinity,
  })

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => {
      return Promise.resolve(authStore.login(credentials))
    },
    onSuccess: (user) => {
      qc.setQueryData(AUTH_KEY, user)
    },
  })

  const logout = useCallback(() => {
    authStore.logout()
    qc.setQueryData(AUTH_KEY, null)
    qc.clear()
  }, [qc])

  return {
    user: user ?? null,
    isAuthenticated: Boolean(user),
    login: loginMutation.mutateAsync,
    logout,
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,
  }
}
