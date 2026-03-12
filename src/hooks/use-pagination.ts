import { useState, useMemo } from 'react'

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50] as const
export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number]

export function usePagination<T>(items: T[], defaultPageSize: PageSize = 10) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState<PageSize>(defaultPageSize)

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))

  // Reset to page 1 when items change significantly
  const safePage = Math.min(page, totalPages)

  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize
    return items.slice(start, start + pageSize)
  }, [items, safePage, pageSize])

  const goToPage = (p: number) => setPage(Math.max(1, Math.min(p, totalPages)))
  const nextPage = () => goToPage(safePage + 1)
  const prevPage = () => goToPage(safePage - 1)

  const changePageSize = (size: PageSize) => {
    setPageSize(size)
    setPage(1)
  }

  const pageNumbers = useMemo(() => {
    const nums: (number | '...')[] = []
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 1) {
        nums.push(i)
      } else if (nums[nums.length - 1] !== '...') {
        nums.push('...')
      }
    }
    return nums
  }, [totalPages, safePage])

  const rangeStart = (safePage - 1) * pageSize + 1
  const rangeEnd = Math.min(safePage * pageSize, items.length)

  return {
    page: safePage,
    pageSize,
    totalPages,
    paginated,
    pageNumbers,
    rangeStart,
    rangeEnd,
    totalItems: items.length,
    goToPage,
    nextPage,
    prevPage,
    changePageSize,
    canPrev: safePage > 1,
    canNext: safePage < totalPages,
  }
}
