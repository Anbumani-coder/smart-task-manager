import type { Task, CreateTaskInput, UpdateTaskInput } from '@/types'
import { storage, STORAGE_KEYS } from '@/lib/storage'
import { generateId, getTodayString } from '@/lib/utils'
import { SEED_TASKS } from '@/lib/seed-data'

// ── Initialize storage with seed data on first run ───────────────────────────

function initializeStore(): Task[] {
  const existing = storage.get<Task[] | null>(STORAGE_KEYS.TASKS, null)
  if (!existing) {
    storage.set(STORAGE_KEYS.TASKS, SEED_TASKS)
    return SEED_TASKS
  }
  return existing
}

// ── CRUD operations ───────────────────────────────────────────────────────────

export const taskStore = {
  getAll(): Task[] {
    return initializeStore()
  },

  getById(id: string): Task | undefined {
    return this.getAll().find((t) => t.id === id)
  },

  create(input: CreateTaskInput): Task {
    const now = new Date().toISOString()
    const task: Task = {
      id: generateId(),
      ...input,
      createdAt: now,
      updatedAt: now,
    }
    const tasks = this.getAll()
    storage.set(STORAGE_KEYS.TASKS, [task, ...tasks])
    return task
  },

  update(input: UpdateTaskInput): Task {
    const { id, ...changes } = input
    const tasks = this.getAll()
    const idx = tasks.findIndex((t) => t.id === id)
    if (idx === -1) throw new Error(`Task with id "${id}" not found`)

    const updated: Task = {
      ...tasks[idx],
      ...changes,
      id,
      updatedAt: new Date().toISOString(),
    }
    const next = [...tasks]
    next[idx] = updated
    storage.set(STORAGE_KEYS.TASKS, next)
    return updated
  },

  delete(id: string): void {
    const tasks = this.getAll().filter((t) => t.id !== id)
    storage.set(STORAGE_KEYS.TASKS, tasks)
  },

  reset(): void {
    storage.set(STORAGE_KEYS.TASKS, SEED_TASKS)
  },
}
