import { describe, expect, it } from 'vitest'
import type { Product } from '../models/restaurant'
import { filterProducts } from './catalog'

const products: Product[] = [
  {
    id: 'one',
    name: 'Caprese',
    description: 'Fresh mozzarella and tomato',
    categoryId: 'appetizer',
    imageUrl: 'https://example.com/caprese.png',
  },
  {
    id: 'two',
    name: 'Tiramisu',
    description: 'Coffee and cocoa dessert',
    categoryId: 'dessert',
    imageUrl: 'https://example.com/tiramisu.png',
  },
]

describe('filterProducts', () => {
  it('searches names without case sensitivity', () => {
    expect(filterProducts(products, 'CAPRESE', 'all').map((product) => product.id)).toEqual([
      'one',
    ])
  })

  it('searches product descriptions', () => {
    expect(filterProducts(products, 'coffee', 'all').map((product) => product.id)).toEqual([
      'two',
    ])
  })

  it('shows all categories when the all option is selected', () => {
    expect(filterProducts(products, '', 'all')).toHaveLength(2)
  })

  it('combines text search with category selection', () => {
    expect(filterProducts(products, 'fresh', 'dessert')).toEqual([])
  })
})
