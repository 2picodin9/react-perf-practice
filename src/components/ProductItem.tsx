import { memo } from 'react'
import type { Product } from '../api/products'
import { formatPrice } from '../utils'

type Props = {
  product: Product
  isFavorite: boolean
  isSelected: boolean
  onSelect: (id: number) => void
  onToggleFavorite: (id: number) => void
}

// memo skips re-rendering a row unless one of its props changes.
export const ProductItem = memo(function ProductItem({
  product,
  isFavorite,
  isSelected,
  onSelect,
  onToggleFavorite,
}: Props) {
  return (
    <li className={isSelected ? 'selected' : undefined}>
      <button
        className="name"
        aria-expanded={isSelected}
        onClick={() => onSelect(product.id)}
      >
        {product.name}
      </button>
      <span>{formatPrice(product.price)}</span>
      <button
        aria-label={`Favorite ${product.name}`}
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
      >
        {isFavorite ? '★' : '☆'}
      </button>
      {isSelected && <p>Category: {product.category}</p>}
    </li>
  )
})
