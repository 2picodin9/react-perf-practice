import { describe, expect, it } from 'vitest'
import { filterAndSort } from './utils'

const products = [
  { id: 1, name: 'Robot', category: 'Toys', price: 30 },
  { id: 2, name: 'Atlas', category: 'Books', price: 50 },
  { id: 3, name: 'Rocket', category: 'Toys', price: 10 },
]
const names = (list: typeof products) => list.map((p) => p.name)

describe('filterAndSort', () => {
  it('filters by name, ignoring case and surrounding spaces', () => {
    expect(names(filterAndSort(products, '  RO ', 'name'))).toEqual(['Robot', 'Rocket'])
  })

  it('sorts by price without mutating the input', () => {
    expect(names(filterAndSort(products, '', 'price'))).toEqual(['Rocket', 'Robot', 'Atlas'])
    expect(names(products)).toEqual(['Robot', 'Atlas', 'Rocket'])
  })
})
