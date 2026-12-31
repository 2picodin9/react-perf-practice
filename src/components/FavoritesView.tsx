import { useMemo } from 'react'
import type { Product } from '../api/products'
import { useFavorites } from '../store/favorites'
import { formatPrice } from '../utils'

export default function FavoritesView({ products }: { products: Product[] }) {
  const ids = useFavorites((s) => s.ids)
  const toggle = useFavorites((s) => s.toggle)

  const favorites = useMemo(
    () => products.filter((p) => ids.includes(p.id)),
    [products, ids],
  )
  const total = favorites.reduce((sum, p) => sum + p.price, 0)

  if (favorites.length === 0) return <p>No favorites yet.</p>

  return (
    <>
      <p>Total: {formatPrice(total)}</p>
      <ul>
        {favorites.map((p) => (
          <li key={p.id}>
            <span className="name">{p.name}</span>
            <span>{formatPrice(p.price)}</span>
            <button aria-label={`Remove ${p.name}`} onClick={() => toggle(p.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
