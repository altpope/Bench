<template>
  <div class="min-h-screen bg-base-100">
    <!-- Header -->
    <header class="bg-primary text-primary-content py-8 shadow-lg">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl font-bold mb-2">Our Menu</h1>
        <p class="text-primary-content/80">Explore our delicious selection of dishes</p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center py-12">
        <LoadingSpinner />
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="mb-8">
        <ErrorMessage :message="error" @retry="retryLoad" />
      </div>

      <!-- Content -->
      <div v-else>
        <!-- Filters -->
        <div class="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <SearchBar v-model="searchQuery" />
          <CategoryFilter v-model="selectedCategory" :categories="categories" />
        </div>

        <!-- Results Info -->
        <div class="mb-6">
          <p class="text-base-content/70">
            Showing {{ filteredProducts.length }} of {{ products.length }} products
          </p>
        </div>

        <!-- Products Grid -->
        <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            @view-details="openProductModal"
          />
        </div>

        <!-- No Results -->
        <div v-else class="text-center py-12">
          <svg
            class="w-16 h-16 mx-auto mb-4 text-base-content/30"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 class="text-xl font-semibold mb-2">No products found</h3>
          <p class="text-base-content/70">Try adjusting your search or filter criteria</p>
        </div>
      </div>
    </main>

    <!-- Product Modal -->
    <ProductModal :product="selectedProduct" :is-open="showModal" @close="closeProductModal" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useMenuState } from '@/composables/useMenuState'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const {
  products,
  categories,
  selectedCategory,
  searchQuery,
  loading,
  error,
  selectedProduct,
  showModal,
  filteredProducts,
  initializeMenu,
  openProductModal,
  closeProductModal,
  setSearchQuery,
  setSelectedCategory,
  retryLoad,
} = useMenuState()

onMounted(() => {
  initializeMenu()
})
</script>
