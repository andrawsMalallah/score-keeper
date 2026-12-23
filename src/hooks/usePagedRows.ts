'use client'

import { useInfiniteQuery, type QueryKey } from '@tanstack/react-query'
import { flattenPages, pageRange, toPage } from '@/lib/paging'

/**
 * A list fetched a page at a time: the first few rows up front, more on each
 * loadMore(). `fetchRows` must return the rows in the inclusive range it is
 * given, in a stable order, or pages overlap and skip rows.
 */
export function usePagedRows<Row extends { id: string }>(
  queryKey: QueryKey,
  fetchRows: (from: number, to: number) => Promise<Row[]>,
) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: async ({ pageParam }) => {
      const [from, to] = pageRange(pageParam)
      return toPage(await fetchRows(from, to), pageParam)
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextOffset,
  })

  return {
    rows: query.data ? flattenPages(query.data.pages) : undefined,
    isPending: query.isPending,
    isError: query.isError,
    hasMore: query.hasNextPage,
    isLoadingMore: query.isFetchingNextPage,
    loadMore: () => query.fetchNextPage(),
  }
}
