import { useCallback, useMemo, useState } from 'react'
import type { Product } from '../api/products'
import { useFavorites } from '../store/favorites'
import { filterAndSort, type SortKey } from '../utils'
import { ProductItem } from './ProductItem'

export function ProductList({ products }: { products: Product[] }) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('name')
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const favoriteIds = useFavorites((s) => s.ids)
  // Store actions are already stable, so this needs no useCallback.
  const toggle = useFavorites((s) => s.toggle)

  // Re-filter only when the inputs change, not on every select or favorite click.
  const visible = useMemo(
    () => filterAndSort(products, search, sortBy),
    [products, search, sortBy],
  )
  const favorites = useMemo(() => new Set(favoriteIds), [favoriteIds])

  // A stable reference, so that memo(ProductItem) can do its job.
  const handleSelect = useCallback((id: number) => {
    setSelectedId((current) => (current === id ? null : id))
  }, [])

  return (
    <>
      <div className="controls">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          aria-label="Sort by"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortKey)}
        >
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>
      <p>{visible.length} products</p>
      <ul>
        {visible.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            isFavorite={favorites.has(product.id)}
            isSelected={selectedId === product.id}
            onSelect={handleSelect}
            onToggleFavorite={toggle}
          />
        ))}
      </ul>
    </>
  )
}
