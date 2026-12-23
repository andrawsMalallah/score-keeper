/** The setup screen's lists open short and grow by a bigger step on "Load more". */
export const FIRST_PAGE_SIZE = 3
export const NEXT_PAGE_SIZE = 10

export interface Page<Row> {
  rows: Row[]
  /** Where the next page starts, or undefined when nothing is left. */
  nextOffset: number | undefined
}

function pageSize(offset: number): number {
  return offset === 0 ? FIRST_PAGE_SIZE : NEXT_PAGE_SIZE
}

/**
 * The inclusive `[from, to]` range to request for the page starting at
 * `offset`. It asks for one row more than the page shows, which is how
 * toPage knows whether to offer "Load more" without a separate count query.
 */
export function pageRange(offset: number): [from: number, to: number] {
  return [offset, offset + pageSize(offset)]
}

/** Turns the rows fetched for pageRange(offset) into what the page shows. */
export function toPage<Row>(fetched: Row[], offset: number): Page<Row> {
  const size = pageSize(offset)

  return {
    rows: fetched.slice(0, size),
    nextOffset: fetched.length > size ? offset + size : undefined,
  }
}

/**
 * Every loaded row in page order. Pages are fetched by offset, so a row added
 * on another device between two fetches can push one into the next page too;
 * the repeat is dropped.
 */
export function flattenPages<Row extends { id: string }>(
  pages: readonly { rows: Row[] }[],
): Row[] {
  const rowsById = new Map(
    pages.flatMap((page) => page.rows).map((row) => [row.id, row]),
  )

  return [...rowsById.values()]
}
