<template>
  <div class="min-h-screen bg-base-100">
    <!-- Header -->
    <header class="bg-primary text-primary-content py-8 shadow-lg">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p class="text-primary-content/80">Manage products and categories</p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <div v-if="loading" class="flex justify-center py-12">
        <span class="loading loading-spinner loading-lg"></span>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Tabs -->
        <div role="tablist" class="tabs tabs-lifted lg:col-span-3">
          <!-- Categories Tab -->
          <input
            type="radio"
            name="admin_tabs"
            role="tab"
            class="tab"
            aria-label="Categories"
            :checked="activeTab === 'categories'"
            @change="activeTab = 'categories'"
          />
          <div role="tabpanel" class="tab-content bg-base-100 border-base-300 rounded-box p-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 class="text-2xl font-bold mb-6">Create/Edit Category</h2>
                <CategoryForm
                  :initial-data="editingCategory"
                  @success="onCategorySuccess"
                  @cancel="editingCategory = undefined"
                />
              </div>
              <div>
                <CategoryList
                  :categories="categories"
                  :loading="loadingCategories"
                  @edit="editingCategory = $event"
                  @refresh="fetchCategories"
                />
              </div>
            </div>
          </div>

          <!-- Products Tab -->
          <input
            type="radio"
            name="admin_tabs"
            role="tab"
            class="tab"
            aria-label="Products"
            :checked="activeTab === 'products'"
            @change="activeTab = 'products'"
          />
          <div role="tabpanel" class="tab-content bg-base-100 border-base-300 rounded-box p-6">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 class="text-2xl font-bold mb-6">Create/Edit Product</h2>
                <ProductForm
                  :categories="categories"
                  :initial-data="editingProduct"
                  @success="onProductSuccess"
                  @cancel="editingProduct = undefined"
                />
              </div>
              <div>
                <ProductList
                  :products="products"
                  :categories="categories"
                  :loading="loadingProducts"
                  @edit="editingProduct = $event"
                  @refresh="fetchProducts"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getProducts } from '@/services/productService'
import { getCategories } from '@/services/categoryService'
import CategoryForm from '@/components/admin/CategoryForm.vue'
import CategoryList from '@/components/admin/CategoryList.vue'
import ProductForm from '@/components/admin/ProductForm.vue'
import ProductList from '@/components/admin/ProductList.vue'
import type { Category, Product } from '@/types'

const activeTab = ref<'categories' | 'products'>('categories')
const categories = ref<Category[]>([])
const products = ref<Product[]>([])
const editingCategory = ref<Category | undefined>(undefined)
const editingProduct = ref<Product | undefined>(undefined)
const loadingCategories = ref<boolean>(false)
const loadingProducts = ref<boolean>(false)
const loading = ref<boolean>(false)

async function fetchCategories() {
  loadingCategories.value = true
  try {
    categories.value = await getCategories()
    editingCategory.value = undefined
  } catch (err) {
    console.error('Error fetching categories:', err)
  } finally {
    loadingCategories.value = false
  }
}

async function fetchProducts() {
  loadingProducts.value = true
  try {
    products.value = await getProducts()
    editingProduct.value = undefined
  } catch (err) {
    console.error('Error fetching products:', err)
  } finally {
    loadingProducts.value = false
  }
}

async function initializeAdmin() {
  loading.value = true
  try {
    await Promise.all([fetchCategories(), fetchProducts()])
  } catch (err) {
    console.error('Error initializing admin:', err)
  } finally {
    loading.value = false
  }
}

function onCategorySuccess() {
  fetchCategories()
  fetchProducts()
}

function onProductSuccess() {
  fetchProducts()
}

onMounted(() => {
  initializeAdmin()
})
</script>
