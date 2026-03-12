import { describe, it, expect, beforeEach } from 'vitest'
import { storage, STORAGE_KEYS } from '@/lib/storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('get', () => {
    it('returns fallback when key does not exist', () => {
      expect(storage.get('nonexistent', 'default')).toBe('default')
    })

    it('returns stored value when key exists', () => {
      storage.set('test', { value: 42 })
      expect(storage.get('test', null)).toEqual({ value: 42 })
    })

    it('handles array values', () => {
      storage.set('arr', [1, 2, 3])
      expect(storage.get('arr', [])).toEqual([1, 2, 3])
    })
  })

  describe('set', () => {
    it('stores and retrieves a string', () => {
      storage.set('key', 'hello')
      expect(storage.get('key', '')).toBe('hello')
    })

    it('stores and retrieves an object', () => {
      const obj = { name: 'test', count: 5 }
      storage.set('obj', obj)
      expect(storage.get('obj', null)).toEqual(obj)
    })

    it('overwrites existing value', () => {
      storage.set('key', 'first')
      storage.set('key', 'second')
      expect(storage.get('key', '')).toBe('second')
    })
  })

  describe('remove', () => {
    it('removes an existing key', () => {
      storage.set('key', 'value')
      storage.remove('key')
      expect(storage.get('key', 'missing')).toBe('missing')
    })

    it('does not throw for non-existent key', () => {
      expect(() => storage.remove('nonexistent')).not.toThrow()
    })
  })

  describe('clear', () => {
    it('removes all prefixed keys', () => {
      storage.set(STORAGE_KEYS.TASKS, [{ id: '1' }])
      storage.set(STORAGE_KEYS.USER, { email: 'test@test.com' })
      storage.clear()
      expect(storage.get(STORAGE_KEYS.TASKS, null)).toBeNull()
      expect(storage.get(STORAGE_KEYS.USER, null)).toBeNull()
    })
  })

  describe('STORAGE_KEYS', () => {
    it('has expected keys', () => {
      expect(STORAGE_KEYS.TASKS).toBe('tasks')
      expect(STORAGE_KEYS.USER).toBe('user')
    })
  })
})
