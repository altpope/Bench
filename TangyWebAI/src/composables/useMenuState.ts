import { ref, computed } from 'vue'
import { getProducts, getProductsByCategory } from '@/services/productService'
import { getCategories } from '@/services/categoryService'
import type { Product, Category } from '@/types'

export function useMenuState() {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const selectedCategory = ref<string>('all')
  const searchQuery = ref<string>('')
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const selectedProduct = ref<Product | null>(null)
  const showModal = ref<boolean>(false)

  const filteredProducts = computed(() => {
    let result = products.value

    // Filter by category
    if (selectedCategory.value !== 'all') {
      result = result.filter(p => p.categoryId === selectedCategory.value)
    }

    // Filter by search query
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      )
    }

    return result
  })

  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      products.value = await getProducts()
    } catch (err) {
      error.value = 'Failed to load products. Please try again.'
      console.error('Error fetching products:', err)
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    loading.value = true
    error.value = null
    try {
      categories.value = await getCategories()
    } catch (err) {
      error.value = 'Failed to load categories. Please try again.'
      console.error('Error fetching categories:', err)
    } finally {
      loading.value = false
    }
  }

  async function initializeMenu() {
    loading.value = true
    error.value = null
    try {
      await Promise.all([fetchCategories(), fetchProducts()])
    } catch (err) {
      error.value = 'Failed to initialize menu. Please try again.'
      console.error('Error initializing menu:', err)
    } finally {
      loading.value = false
    }
  }

  function openProductModal(product: Product) {
    selectedProduct.value = product
    showModal.value = true
  }

  function closeProductModal() {
    showModal.value = false
    selectedProduct.value = null
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function setSelectedCategory(categoryId: string) {
    selectedCategory.value = categoryId
  }

  function retryLoad() {
    initializeMenu()
  }

  return {
    products,
    categories,
    selectedCategory,
    searchQuery,
    loading,
    error,
    selectedProduct,
    showModal,
    filteredProducts,
    fetchProducts,
    fetchCategories,
    initializeMenu,
    openProductModal,
    closeProductModal,
    setSearchQuery,
    setSelectedCategory,
    retryLoad,
  }
}
