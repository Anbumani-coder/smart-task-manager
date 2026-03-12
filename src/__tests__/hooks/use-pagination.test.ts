import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { usePagination } from '@/hooks/use-pagination'

const makeItems = (count: number) => Array.from({ length: count }, (_, i) => i + 1)

describe('usePagination', () => {
  it('returns all items on one page when count <= pageSize', () => {
    const { result } = renderHook(() => usePagination(makeItems(5), 10))
    expect(result.current.paginated).toEqual([1, 2, 3, 4, 5])
    expect(result.current.totalPages).toBe(1)
  })

  it('paginates correctly', () => {
    const { result } = renderHook(() => usePagination(makeItems(25), 10))
    expect(result.current.paginated).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    expect(result.current.totalPages).toBe(3)
  })

  it('navigates to next page', () => {
    const { result } = renderHook(() => usePagination(makeItems(25), 10))
    act(() => result.current.nextPage())
    expect(result.current.page).toBe(2)
    expect(result.current.paginated).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20])
  })

  it('navigates to previous page', () => {
    const { result } = renderHook(() => usePagination(makeItems(25), 10))
    act(() => result.current.nextPage())
    act(() => result.current.prevPage())
    expect(result.current.page).toBe(1)
  })

  it('cannot go before page 1', () => {
    const { result } = renderHook(() => usePagination(makeItems(10), 5))
    act(() => result.current.prevPage())
    expect(result.current.page).toBe(1)
  })

  it('cannot exceed total pages', () => {
    const { result } = renderHook(() => usePagination(makeItems(10), 5))
    act(() => { result.current.nextPage(); result.current.nextPage(); result.current.nextPage() })
    expect(result.current.page).toBe(2)
  })

  it('reports correct range', () => {
    const { result } = renderHook(() => usePagination(makeItems(25), 10))
    expect(result.current.rangeStart).toBe(1)
    expect(result.current.rangeEnd).toBe(10)
    act(() => result.current.nextPage())
    expect(result.current.rangeStart).toBe(11)
    expect(result.current.rangeEnd).toBe(20)
  })

  it('changes page size and resets to page 1', () => {
    const { result } = renderHook(() => usePagination(makeItems(50), 10))
    act(() => result.current.nextPage())
    act(() => result.current.changePageSize(20))
    expect(result.current.page).toBe(1)
    expect(result.current.paginated).toHaveLength(20)
  })

  it('returns correct canPrev and canNext', () => {
    const { result } = renderHook(() => usePagination(makeItems(15), 5))
    expect(result.current.canPrev).toBe(false)
    expect(result.current.canNext).toBe(true)
    act(() => result.current.goToPage(3))
    expect(result.current.canPrev).toBe(true)
    expect(result.current.canNext).toBe(false)
  })
})
