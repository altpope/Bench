# Restaurant Website - Complete Requirements for AI Agent

## PROJECT OVERVIEW

Build a Vue 3 restaurant menu website with Firebase backend. The application displays products organized by categories with real-time search and filtering. Includes a public customer menu page and an admin CRUD interface for managing products and categories.

**Timeline**: Single implementation phase covering all MVP features
**Tech Stack**: Vue 3 + TypeScript + Vite + Firebase + Tailwind CSS + daisyUI

---

## PART 1: SETUP & CONFIGURATION

### 1.1 Install Dependencies

Add these packages to `package.json`:

```bash
npm install firebase
npm install -D tailwindcss postcss autoprefixer daisyui
```

After installing, run:
```bash
npx tailwindcss init -p
```

This creates `tailwind.config.js` and `postcss.config.js`

### 1.2 Tailwind CSS Configuration

**File: `tailwind.config.js`**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["light", "dark"],
  },
}
```

**File: `src/main.css`** - Add at top:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**File: `src/main.ts`** - Import CSS:
```typescript
import './main.css'
```

### 1.3 Environment Variables

Create `.env.local` file (add to .gitignore if not already):
```
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
VITE_FIREBASE_DATABASE_URL=your_database_url_here
```

**CRITICAL**: Do NOT hardcode these values in source code. All Firebase initialization must read from `import.meta.env.VITE_*`

### 1.4 Firebase Configuration Module

**File: `src/config/firebase.ts`**
```typescript
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const storage = getStorage(app)
export default app
```

### 1.5 TypeScript Types

**File: `src/types/index.ts`**
```typescript
export interface Product {
  id: string
  name: string
  description: string
  price: number
  categoryId: string
  imageUrl: string
  availability: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  description: string
  createdAt: Date
  updatedAt: Date
}

export interface FormErrors {
  [key: string]: string
}
```

### 1.6 Firebase Services

**File: `src/services/productService.ts`**
```typescript
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Product } from '@/types'

const productsCollection = collection(db, 'products')

export async function getProducts(): Promise<Product[]> {
  try {
    const querySnapshot = await getDocs(productsCollection)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    } as Product))
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const docRef = doc(db, 'products', id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate() || new Date(),
        updatedAt: docSnap.data().updatedAt?.toDate() || new Date(),
      } as Product
    }
    return null
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

export async function createProduct(
  productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  try {
    const docRef = await addDoc(productsCollection, {
      ...productData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating product:', error)
    throw error
  }
}

export async function updateProduct(
  id: string,
  productData: Partial<Omit<Product, 'id' | 'createdAt'>>
): Promise<void> {
  try {
    const docRef = doc(db, 'products', id)
    await updateDoc(docRef, {
      ...productData,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error('Error updating product:', error)
    throw error
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'products', id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting product:', error)
    throw error
  }
}
```

**File: `src/services/categoryService.ts`**
```typescript
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Category } from '@/types'

const categoriesCollection = collection(db, 'categories')

export async function getCategories(): Promise<Category[]> {
  try {
    const querySnapshot = await getDocs(categoriesCollection)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    } as Category))
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

export async function getCategoryById(id: string): Promise<Category | null> {
  try {
    const docRef = doc(db, 'categories', id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate() || new Date(),
        updatedAt: docSnap.data().updatedAt?.toDate() || new Date(),
      } as Category
    }
    return null
  } catch (error) {
    console.error('Error fetching category:', error)
    throw error
  }
}

export async function createCategory(
  categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  try {
    // Check for duplicate name
    const q = query(categoriesCollection, where('name', '==', categoryData.name))
    const querySnapshot = await getDocs(q)
    if (!querySnapshot.empty) {
      throw new Error('Category with this name already exists')
    }

    const docRef = await addDoc(categoriesCollection, {
      ...categoryData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating category:', error)
    throw error
  }
}

export async function updateCategory(
  id: string,
  categoryData: Partial<Omit<Category, 'id' | 'createdAt'>>
): Promise<void> {
  try {
    // Check for duplicate name if updating name
    if (categoryData.name) {
      const q = query(
        categoriesCollection,
        where('name', '==', categoryData.name)
      )
      const querySnapshot = await getDocs(q)
      if (!querySnapshot.empty && querySnapshot.docs[0].id !== id) {
        throw new Error('Category with this name already exists')
      }
    }

    const docRef = doc(db, 'categories', id)
    await updateDoc(docRef, {
      ...categoryData,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error('Error updating category:', error)
    throw error
  }
}

export async function deleteCategory(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'categories', id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting category:', error)
    throw error
  }
}

export async function getProductCountByCategory(categoryId: string): Promise<number> {
  try {
    const q = query(
      collection(db, 'products'),
      where('categoryId', '==', categoryId)
    )
    const querySnapshot = await getDocs(q)
    return querySnapshot.size
  } catch (error) {
    console.error('Error getting product count:', error)
    throw error
  }
}
```

---

## PART 2: CUSTOMER MENU PAGE

### 2.1 Composable for Menu State

**File: `src/composables/useMenuState.ts`**
```typescript
import { ref, computed } from 'vue'
import { getProducts, getProductById } from '@/services/productService'
import { getCategories } from '@/services/categoryService'
import type { Product, Category } from '@/types'

export function useMenuState() {
  const products = ref<Product[]>([])
  const categories = ref<Category[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')
  const selectedCategoryId = ref<string | null>(null)

  const filteredProducts = computed(() => {
    let result = products.value

    // Filter by category
    if (selectedCategoryId.value && selectedCategoryId.value !== 'all') {
      result = result.filter(p => p.categoryId === selectedCategoryId.value)
    }

    // Filter by search
    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      )
    }

    return result
  })

  async function loadProducts() {
    loading.value = true
    error.value = null
    try {
      products.value = await getProducts()
    } catch (err) {
      error.value = 'Failed to load products. Please try again.'
      console.error('Error loading products:', err)
    } finally {
      loading.value = false
    }
  }

  async function loadCategories() {
    try {
      categories.value = await getCategories()
    } catch (err) {
      console.error('Error loading categories:', err)
    }
  }

  async function refresh() {
    await Promise.all([loadProducts(), loadCategories()])
  }

  function clearSearch() {
    searchQuery.value = ''
  }

  return {
    products,
    categories,
    loading,
    error,
    searchQuery,
    selectedCategoryId,
    filteredProducts,
    loadProducts,
    loadCategories,
    refresh,
    clearSearch,
  }
}
```

### 2.2 Loading Spinner Component

**File: `src/components/LoadingSpinner.vue`**
```vue
<template>
  <div class="flex justify-center items-center py-12">
    <div class="loading loading-spinner loading-lg text-primary"></div>
  </div>
</template>

<script setup lang="ts">
// Spinner provided by daisyUI
</script>
```

### 2.3 Error Message Component

**File: `src/components/ErrorMessage.vue`**
```vue
<template>
  <div class="alert alert-error shadow-lg mb-4">
    <div>
      <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2m2-2l2 2m-2 2l-2-2m2 2l2-2" />
      </svg>
      <span>{{ message }}</span>
    </div>
    <div class="flex-none">
      <button class="btn btn-sm btn-ghost" @click="$emit('retry')">Retry</button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string
}>()

defineEmits<{
  retry: []
}>()
</script>
```

### 2.4 Search Bar Component

**File: `src/components/SearchBar.vue`**
```vue
<template>
  <div class="mb-4">
    <input
      v-model="internalSearch"
      type="text"
      placeholder="Search by name or description..."
      class="input input-bordered w-full"
    />
    <button
      v-if="internalSearch"
      @click="clearSearch"
      class="btn btn-sm btn-ghost mt-2"
    >
      Clear Search
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
}>()

const internalSearch = ref(props.modelValue)

watch(internalSearch, value => {
  emit('update:modelValue', value)
})

function clearSearch() {
  internalSearch.value = ''
  emit('clear')
}
</script>
```

### 2.5 Category Filter Component

**File: `src/components/CategoryFilter.vue`**
```vue
<template>
  <div class="mb-4">
    <select
      v-model="selectedCategory"
      class="select select-bordered w-full"
    >
      <option value="all">All Categories</option>
      <option
        v-for="category in categories"
        :key="category.id"
        :value="category.id"
      >
        {{ category.name }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Category } from '@/types'

const props = defineProps<{
  categories: Category[]
  modelValue: string | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | null]
}>()

const selectedCategory = ref<string>(props.modelValue === 'all' || !props.modelValue ? 'all' : props.modelValue)

watch(selectedCategory, value => {
  emit('update:modelValue', value === 'all' ? null : value)
})

watch(() => props.modelValue, newValue => {
  selectedCategory.value = newValue === 'all' || !newValue ? 'all' : newValue
}, { deep: true })
</script>
```

### 2.6 Product Card Component

**File: `src/components/ProductCard.vue`**
```vue
<template>
  <div class="card bg-base-100 shadow-xl cursor-pointer hover:shadow-2xl transition-shadow" @click="openModal">
    <figure class="px-4 pt-4">
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="rounded-lg h-48 w-full object-cover"
        @error="handleImageError"
      />
    </figure>
    <div class="card-body">
      <div class="flex justify-between items-start">
        <h2 class="card-title text-lg">{{ product.name }}</h2>
        <div class="badge badge-primary">{{ getCategoryName(product.categoryId) }}</div>
      </div>
      <p class="text-sm text-gray-600 line-clamp-2">{{ product.description }}</p>
      <div class="card-actions justify-between items-center mt-4">
        <span class="text-xl font-bold">${{ product.price.toFixed(2) }}</span>
        <button class="btn btn-primary btn-sm">View Details</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types'

defineProps<{
  product: Product
  categoryName: string
}>()

const emit = defineEmits<{
  open: []
}>()

function openModal() {
  emit('open')
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23e5e7eb" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" font-size="16" fill="%239ca3af" text-anchor="middle" dominant-baseline="middle"%3EImage not found%3C/text%3E%3C/svg%3E'
}

function getCategoryName(categoryId: string): string {
  // This will be passed as prop, so just return categoryName prop value
  // The parent component handles the mapping
  return ''
}
</script>
```

### 2.7 Product Details Modal Component

**File: `src/components/ProductModal.vue`**
```vue
<template>
  <div
    v-if="isOpen"
    class="modal modal-open"
    @click.self="close"
  >
    <div class="modal-box w-11/12 max-w-2xl max-h-[90vh] overflow-y-auto">
      <div class="flex justify-between items-center mb-4">
        <h3 class="font-bold text-lg">{{ product.name }}</h3>
        <button
          @click="close"
          class="btn btn-sm btn-circle btn-ghost"
        >
          ✕
        </button>
      </div>

      <figure class="mb-4">
        <img
          :src="product.imageUrl"
          :alt="product.name"
          class="w-full h-64 object-cover rounded-lg"
          @error="handleImageError"
        />
      </figure>

      <div class="mb-4">
        <div class="badge badge-lg badge-primary mb-2">{{ categoryName }}</div>
        <p class="text-gray-600 mb-4">{{ product.description }}</p>
        <div class="divider"></div>
        <div class="text-2xl font-bold text-primary mb-4">${{ product.price.toFixed(2) }}</div>
      </div>

      <div class="modal-action">
        <button @click="close" class="btn">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Product } from '@/types'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
  categoryName: string
}>()

const emit = defineEmits<{
  close: []
}>()

function close() {
  emit('close')
}

function handleImageError(event: Event) {
  const img = event.target as HTMLImageElement
  img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" font-size="16" fill="%239ca3af" text-anchor="middle" dominant-baseline="middle"%3EImage not found%3C/text%3E%3C/svg%3E'
}

watch(() => props.isOpen, isOpen => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>
```

### 2.8 Menu Page

**File: `src/pages/MenuPage.vue`**
```vue
<template>
  <div class="min-h-screen bg-base-200">
    <!-- Header -->
    <div class="bg-primary text-primary-content py-8 px-4">
      <div class="container mx-auto max-w-6xl">
        <h1 class="text-4xl font-bold mb-2">Our Menu</h1>
        <p class="text-lg opacity-90">Discover our delicious offerings</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mx-auto max-w-6xl px-4 py-8">
      <!-- Error State -->
      <ErrorMessage
        v-if="error"
        :message="error"
        @retry="refresh"
      />

      <!-- Search and Filter -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <SearchBar
          v-model="searchQuery"
          @clear="clearSearch"
        />
        <CategoryFilter
          v-model="selectedCategoryId"
          :categories="categories"
        />
      </div>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" />

      <!-- Products Grid -->
      <div v-else-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          :category-name="getCategoryName(product.categoryId)"
          @open="openProductModal(product)"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <p class="text-xl text-gray-600">No products found. Try a different search or category.</p>
        <button
          @click="clearSearch"
          class="btn btn-primary mt-4"
        >
          View All Products
        </button>
      </div>
    </div>

    <!-- Product Details Modal -->
    <ProductModal
      :is-open="showModal"
      :product="selectedProduct"
      :category-name="selectedProduct ? getCategoryName(selectedProduct.categoryId) : ''"
      @close="showModal = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useMenuState } from '@/composables/useMenuState'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import ProductCard from '@/components/ProductCard.vue'
import ProductModal from '@/components/ProductModal.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import type { Product } from '@/types'

const {
  products,
  categories,
  loading,
  error,
  searchQuery,
  selectedCategoryId,
  filteredProducts,
  loadProducts,
  loadCategories,
  refresh,
  clearSearch,
} = useMenuState()

const showModal = ref(false)
const selectedProduct = ref<Product | null>(null)

const categoryMap = computed(() => {
  const map: { [key: string]: string } = {}
  categories.value.forEach(cat => {
    map[cat.id] = cat.name
  })
  return map
})

onMounted(async () => {
  await loadCategories()
  await loadProducts()
})

function openProductModal(product: Product) {
  selectedProduct.value = product
  showModal.value = true
}

function getCategoryName(categoryId: string): string {
  return categoryMap.value[categoryId] || 'Unknown'
}
</script>
```

---

## PART 3: ADMIN INTERFACE (Continued in next section due to length)
