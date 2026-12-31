import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type FavoritesState = {
  ids: number[]
  toggle: (id: number) => void
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set) => ({
      ids: [],
      toggle: (id) =>
        set(({ ids }) => ({
          ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
        })),
    }),
    { name: 'favorites' },
  ),
)
