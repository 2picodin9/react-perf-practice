import type { Product } from './api/products'

export type SortKey = 'name' | 'price'

export function filterAndSort(products: Product[], search: string, sortBy: SortKey) {
  const term = search.trim().toLowerCase()
  return products
    .filter((p) => p.name.toLowerCase().includes(term))
    .sort((a, b) =>
      sortBy === 'price' ? a.price - b.price : a.name.localeCompare(b.name),
    )
}

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`
}
