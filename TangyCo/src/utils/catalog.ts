import type { Product } from '../models/restaurant'

export function filterProducts(
  products: Product[],
  searchTerm: string,
  categoryId: string,
): Product[] {
  const term = searchTerm.trim().toLocaleLowerCase()
  return products.filter((product) => {
    const matchesText =
      !term ||
      product.name.toLocaleLowerCase().includes(term) ||
      product.description.toLocaleLowerCase().includes(term)
    const matchesCategory = categoryId === 'all' || product.categoryId === categoryId
    return matchesText && matchesCategory
  })
}
