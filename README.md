# React Performance Practice

A small product list (500 fake items) with search, sort and favorites.
Built with Vite, React, TypeScript, TanStack Query and Zustand.

```sh
npm install
npm run dev         # start the app
npm test            # run tests once
npm run test:watch  # rerun tests on change
npm run lint
npm run build
```

## Where to look

| Topic | File |
| --- | --- |
| `React.lazy` + `Suspense` | `src/App.tsx` |
| `useMemo`, `useCallback` | `src/components/ProductList.tsx` |
| `React.memo` | `src/components/ProductItem.tsx` |
| Server state (React Query) | `src/hooks/useProducts.ts` |
| Client state (Zustand, saved to `localStorage`) | `src/store/favorites.ts` |
| Tests (React Testing Library + Vitest) | `src/App.test.tsx`, `src/utils.test.ts` |

React Query holds data that comes from the "server". Zustand holds data the
user owns. Products are never copied into Zustand; it stores only favorite IDs.

## Exercises

Open React DevTools Profiler, record a click, then try each change:

1. Remove `useCallback` from `handleSelect`. Every row now re-renders, and the
   "re-renders only the row that changed" test fails.
2. Remove `memo` from `ProductItem`. Same result, for a different reason.
3. Remove `useMemo` from `visible`. The tests still pass, but filtering and
   sorting now run on every click.
4. Typing in the search box still renders many rows. Try `useDeferredValue`,
   or list virtualization.
5. Run `npm run build` and find the separate `FavoritesView` chunk.
