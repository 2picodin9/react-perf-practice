import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchProducts } from './api/products'
import App from './App'
import { useFavorites } from './store/favorites'
import { formatPrice } from './utils'

vi.mock('./api/products', () => ({ fetchProducts: vi.fn() }))

// Each row formats its price once per render, so this spy counts row renders.
vi.mock('./utils', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./utils')>()
  return { ...actual, formatPrice: vi.fn(actual.formatPrice) }
})

const products = [
  { id: 1, name: 'Robot', category: 'Toys', price: 30 },
  { id: 2, name: 'Atlas', category: 'Books', price: 50 },
]

function renderApp() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  render(
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>,
  )
  return userEvent.setup()
}

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(fetchProducts).mockResolvedValue(products)
    useFavorites.setState({ ids: [] })
  })

  it('shows a loading state, then the products', async () => {
    renderApp()

    expect(screen.getByRole('status')).toHaveTextContent('Loading products')
    expect(await screen.findByText('Robot')).toBeInTheDocument()
    expect(screen.getByText('Atlas')).toBeInTheDocument()
  })

  it('recovers from a failed request with Retry', async () => {
    vi.mocked(fetchProducts).mockRejectedValueOnce(new Error('offline'))
    const user = renderApp()

    await user.click(await screen.findByRole('button', { name: 'Retry' }))

    expect(await screen.findByText('Robot')).toBeInTheDocument()
  })

  it('filters the list as you type', async () => {
    const user = renderApp()

    await user.type(await screen.findByRole('searchbox'), 'atl')

    expect(screen.getByText('Atlas')).toBeInTheDocument()
    expect(screen.queryByText('Robot')).not.toBeInTheDocument()
  })

  it('shows favorites in the lazy-loaded tab and removes them', async () => {
    const user = renderApp()

    await user.click(await screen.findByRole('button', { name: 'Favorite Robot' }))
    await user.click(screen.getByRole('button', { name: 'Favorites (1)' }))

    expect(await screen.findByText('Total: $30.00')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remove Robot' }))

    expect(screen.getByText('No favorites yet.')).toBeInTheDocument()
  })

  it('re-renders only the row that changed', async () => {
    const user = renderApp()
    await screen.findByText('Robot')

    vi.mocked(formatPrice).mockClear()
    await user.click(screen.getByRole('button', { name: 'Favorite Robot' }))
    expect(vi.mocked(formatPrice).mock.calls).toEqual([[30]])

    vi.mocked(formatPrice).mockClear()
    await user.click(screen.getByRole('button', { name: 'Atlas' }))
    expect(vi.mocked(formatPrice).mock.calls).toEqual([[50]])
    expect(screen.getByText('Category: Books')).toBeInTheDocument()
  })
})
