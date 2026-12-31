export type Product = {
  id: number
  name: string
  category: string
  price: number
}

const categories = ['Books', 'Games', 'Music', 'Toys']
const adjectives = ['Classic', 'Modern', 'Tiny', 'Giant', 'Silent']
const nouns = ['Rocket', 'Puzzle', 'Guitar', 'Atlas', 'Robot', 'Lantern', 'Kite']

const products: Product[] = Array.from({ length: 500 }, (_, i) => ({
  id: i + 1,
  name: `${adjectives[i % adjectives.length]} ${nouns[i % nouns.length]} #${i + 1}`,
  category: categories[i % categories.length],
  price: ((i * 37) % 200) + 5,
}))

// Stands in for a real HTTP request.
export function fetchProducts(): Promise<Product[]> {
  return new Promise((resolve) => setTimeout(() => resolve(products), 500))
}
