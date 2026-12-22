import { describe, expect, it } from 'vitest'

import { validateCategoryInput, validateProductInput } from './service'

describe('validateCategoryInput', () => {
  it('trims category names before saving', () => {
    expect(validateCategoryInput({ name: '  Appetizer  ' })).toEqual({ name: 'Appetizer' })
  })

  it('rejects empty category names', () => {
    expect(() => validateCategoryInput({ name: '  ' })).toThrow('Category name is required.')
  })
})

describe('validateProductInput', () => {
  it('normalizes text and accepts a secure image URL', () => {
    expect(
      validateProductInput({
        name: '  Caprese ',
        description: ' Fresh tomato ',
        categoryId: 'appetizer',
        imageUrl: ' https://example.com/caprese.png ',
      }),
    ).toEqual({
      name: 'Caprese',
      description: 'Fresh tomato',
      categoryId: 'appetizer',
      imageUrl: 'https://example.com/caprese.png',
    })
  })

  it('rejects non-HTTP image URLs', () => {
    expect(() =>
      validateProductInput({
        name: 'Caprese',
        description: 'Fresh tomato',
        categoryId: 'appetizer',
        imageUrl: 'javascript:alert(1)',
      }),
    ).toThrow('Image URL must be a valid HTTP or HTTPS URL.')
  })
})
