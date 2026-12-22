import { describe, expect, it } from 'vitest'

import { seedCategories, seedProducts } from './seed-data'

describe('initial Firestore seed data', () => {
  it('includes the three required categories', () => {
    expect(seedCategories.map((category) => category.name)).toEqual([
      'Entree',
      'Appetizer',
      'Dessert',
    ])
  })

  it('includes twelve described products with image URLs and category references', () => {
    expect(seedProducts).toHaveLength(12)
    for (const product of seedProducts) {
      expect(product.description.trim()).not.toBe('')
      expect(product.imageUrl).toMatch(/^https:\/\//)
      expect(seedCategories.some((category) => category.id === product.categoryId)).toBe(true)
    }
  })
})
