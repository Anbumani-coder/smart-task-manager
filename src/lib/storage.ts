const PREFIX = 'stm_'

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(PREFIX + key)
      return item ? (JSON.parse(item) as T) : fallback
    } catch {
      return fallback
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch (err) {
      console.error(`[Storage] Failed to set "${key}":`, err)
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(PREFIX + key)
    } catch (err) {
      console.error(`[Storage] Failed to remove "${key}":`, err)
    }
  },

  clear(): void {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith(PREFIX))
        .forEach((k) => localStorage.removeItem(k))
    } catch (err) {
      console.error('[Storage] Failed to clear:', err)
    }
  },
}

export const STORAGE_KEYS = {
  TASKS: 'tasks',
  USER: 'user',
  THEME: 'theme',
} as const
