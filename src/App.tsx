import { lazy, Suspense, useState } from 'react'
import { ProductList } from './components/ProductList'
import { useProducts } from './hooks/useProducts'
import { useFavorites } from './store/favorites'

// Built as a separate chunk, downloaded the first time the tab is opened.
const FavoritesView = lazy(() => import('./components/FavoritesView'))

export default function App() {
  const [tab, setTab] = useState<'products' | 'favorites'>('products')
  const { data, isPending, isError, refetch } = useProducts()
  const count = useFavorites((s) => s.ids.length)

  return (
    <main>
      <h1>Product Shelf</h1>
      <nav>
        <button aria-pressed={tab === 'products'} onClick={() => setTab('products')}>
          Products
        </button>
        <button aria-pressed={tab === 'favorites'} onClick={() => setTab('favorites')}>
          Favorites ({count})
        </button>
      </nav>

      {isPending ? (
        <p role="status">Loading products…</p>
      ) : isError ? (
        <div role="alert">
          <p>Could not load products.</p>
          <button onClick={() => refetch()}>Retry</button>
        </div>
      ) : tab === 'products' ? (
        <ProductList products={data} />
      ) : (
        <Suspense fallback={<p role="status">Loading favorites…</p>}>
          <FavoritesView products={data} />
        </Suspense>
      )}
    </main>
  )
}
