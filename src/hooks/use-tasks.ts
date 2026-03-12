import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { taskStore } from '@/store/task.store'
import type { CreateTaskInput, UpdateTaskInput } from '@/types'

export const TASKS_QUERY_KEY = ['tasks'] as const

// ── Queries ───────────────────────────────────────────────────────────────────

export function useTasks() {
  return useQuery({
    queryKey: TASKS_QUERY_KEY,
    queryFn: () => taskStore.getAll(),
  })
}

export function useTask(id: string) {
  return useQuery({
    queryKey: [...TASKS_QUERY_KEY, id],
    queryFn: () => {
      const task = taskStore.getById(id)
      if (!task) throw new Error(`Task "${id}" not found`)
      return task
    },
    enabled: Boolean(id),
  })
}

// ── Mutations ─────────────────────────────────────────────────────────────────

export function useCreateTask() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateTaskInput) => {
      return Promise.resolve(taskStore.create(input))
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: TASKS_QUERY_KEY })
    },
  })
}

export function useUpdateTask() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateTaskInput) => {
      return Promise.resolve(taskStore.update(input))
    },
    onSuccess: (updated) => {
      qc.invalidateQueries({ queryKey: TASKS_QUERY_KEY })
      qc.setQueryData([...TASKS_QUERY_KEY, updated.id], updated)
    },
  })
}

export function useDeleteTask() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => {
      taskStore.delete(id)
      return Promise.resolve(id)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: TASKS_QUERY_KEY })
    },
  })
}
