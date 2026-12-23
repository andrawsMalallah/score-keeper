import { describe, expect, it } from 'vitest'

import { flattenPages, pageRange, toPage } from './paging'

/** Rows with only the field paging cares about. */
function rows(count: number, start = 0) {
  return Array.from({ length: count }, (_, index) => ({ id: `${start + index}` }))
}

describe('pageRange', () => {
  it('asks for one more than the three rows of the first page', () => {
    expect(pageRange(0)).toEqual([0, 3])
  })

  it('asks for one more than ten rows on every later page', () => {
    expect(pageRange(3)).toEqual([3, 13])
    expect(pageRange(13)).toEqual([13, 23])
  })
})

describe('toPage', () => {
  it('shows three rows and offers more when a fourth came back', () => {
    expect(toPage(rows(4), 0)).toEqual({ rows: rows(3), nextOffset: 3 })
  })

  it('offers nothing more when exactly three exist', () => {
    expect(toPage(rows(3), 0)).toEqual({ rows: rows(3), nextOffset: undefined })
  })

  it('moves the offset on by ten after a later page', () => {
    expect(toPage(rows(11, 3), 3)).toEqual({ rows: rows(10, 3), nextOffset: 13 })
  })

  it('offers nothing more after a short last page', () => {
    expect(toPage(rows(2, 13), 13)).toEqual({ rows: rows(2, 13), nextOffset: undefined })
  })
})

describe('flattenPages', () => {
  it('keeps page order and drops a row that shifted into the next page', () => {
    // Another device added a row between the two fetches, so row 2 came twice.
    const pages = [{ rows: rows(3) }, { rows: rows(2, 2) }]

    expect(flattenPages(pages)).toEqual(rows(4))
  })
})
