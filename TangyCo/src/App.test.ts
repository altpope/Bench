import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import App from './App.vue'
import { getCategories, getProducts } from './firebase/service'

vi.mock('./firebase/service', () => ({
  createCategory: vi.fn(),
  createProduct: vi.fn(),
  deleteCategory: vi.fn(),
  deleteProduct: vi.fn(),
  getCategories: vi.fn(),
  getProducts: vi.fn(),
  updateCategory: vi.fn(),
  updateProduct: vi.fn(),
}))

const categories = [
  { id: 'appetizer', name: 'Appetizer' },
  { id: 'dessert', name: 'Dessert' },
]
const products = [
  {
    id: 'caprese',
    name: 'Caprese',
    description: 'Fresh tomato and mozzarella',
    categoryId: 'appetizer',
    imageUrl: 'https://example.com/caprese.png',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    description: 'Coffee and cocoa dessert',
    categoryId: 'dessert',
    imageUrl: 'https://example.com/tiramisu.png',
  },
]

describe('customer menu', () => {
  beforeEach(() => {
    vi.mocked(getCategories).mockResolvedValue(categories)
    vi.mocked(getProducts).mockResolvedValue(products)
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = true
      },
    })
    Object.defineProperty(HTMLDialogElement.prototype, 'close', {
      configurable: true,
      value(this: HTMLDialogElement) {
        this.open = false
        this.dispatchEvent(new Event('close'))
      },
    })
  })

  it('loads category choices and displays all products initially', async () => {
    const wrapper = mount(App)
    await flushPromises()

    expect(wrapper.find('#category-filter').findAll('option').map((option) => option.text())).toEqual([
      'All categories',
      'Appetizer',
      'Dessert',
    ])
    expect(wrapper.text()).toContain('Caprese')
    expect(wrapper.text()).toContain('Tiramisu')
  })

  it('opens the selected product details dialog', async () => {
    const wrapper = mount(App)
    await flushPromises()

    await wrapper.get('button[aria-label="View Caprese details"]').trigger('click')
    await flushPromises()

    expect(wrapper.get('dialog').attributes('open')).toBeDefined()
    expect(wrapper.get('#product-detail-title').text()).toBe('Caprese')
  })

  it('displays a visible error when menu data fails to load', async () => {
    vi.mocked(getProducts).mockRejectedValueOnce(new Error('Service unavailable'))
    const wrapper = mount(App)
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toBe('Service unavailable')
  })
})
