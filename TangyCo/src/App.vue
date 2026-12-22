<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue'
import {
  createCategory,
  createProduct,
  deleteCategory,
  deleteProduct,
  getCategories,
  getProducts,
  updateCategory,
  updateProduct,
} from './firebase/service'
import type { Category, Product } from './models/restaurant'
import { filterProducts } from './utils/catalog'

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const search = ref('')
const selectedCategory = ref('all')
const selectedProduct = ref<Product | null>(null)
const detailsDialog = ref<HTMLDialogElement | null>(null)
const activePage = ref<'menu' | 'admin'>('menu')
const adminTab = ref<'products' | 'categories'>('products')
const loading = ref(true)
const busy = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const editingProductId = ref<string | null>(null)
const editingCategoryId = ref<string | null>(null)

const productForm = reactive({
  name: '',
  description: '',
  categoryId: '',
  imageUrl: '',
})
const categoryForm = reactive({ name: '' })

const visibleProducts = computed(() =>
  filterProducts(products.value, search.value, selectedCategory.value),
)
const categoryNames = computed(
  () => new Map(categories.value.map((category) => [category.id, category.name])),
)

watch(selectedProduct, async (product) => {
  if (product) {
    await nextTick()
    detailsDialog.value?.showModal()
  } else if (detailsDialog.value?.open) {
    detailsDialog.value.close()
  }
})

async function loadData() {
  loading.value = true
  errorMessage.value = ''
  try {
    const [loadedProducts, loadedCategories] = await Promise.all([
      getProducts(),
      getCategories(),
    ])
    products.value = loadedProducts
    categories.value = loadedCategories
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to load restaurant data.'
  } finally {
    loading.value = false
  }
}

function clearFeedback() {
  errorMessage.value = ''
  successMessage.value = ''
}

function resetProductForm() {
  editingProductId.value = null
  Object.assign(productForm, { name: '', description: '', categoryId: '', imageUrl: '' })
}

function startEditingProduct(product: Product) {
  editingProductId.value = product.id
  Object.assign(productForm, {
    name: product.name,
    description: product.description,
    categoryId: product.categoryId,
    imageUrl: product.imageUrl,
  })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function saveProduct() {
  clearFeedback()
  busy.value = true
  try {
    if (editingProductId.value) {
      await updateProduct(editingProductId.value, productForm)
      successMessage.value = 'Product updated.'
    } else {
      await createProduct(productForm)
      successMessage.value = 'Product created.'
    }
    resetProductForm()
    await loadData()
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to save product.'
  } finally {
    busy.value = false
  }
}

async function removeProduct(product: Product) {
  if (!window.confirm(`Delete ${product.name}? This cannot be undone.`)) return
  clearFeedback()
  busy.value = true
  try {
    await deleteProduct(product.id)
    products.value = products.value.filter((item) => item.id !== product.id)
    successMessage.value = `${product.name} was deleted.`
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to delete product.'
  } finally {
    busy.value = false
  }
}

function startEditingCategory(category: Category) {
  editingCategoryId.value = category.id
  categoryForm.name = category.name
}

async function saveCategory() {
  clearFeedback()
  busy.value = true
  try {
    if (editingCategoryId.value) {
      const updated = await updateCategory(editingCategoryId.value, categoryForm)
      categories.value = categories.value.map((item) =>
        item.id === updated.id ? updated : item,
      )
      successMessage.value = 'Category updated.'
    } else {
      const created = await createCategory(categoryForm)
      categories.value = [...categories.value, created].sort((a, b) =>
        a.name.localeCompare(b.name),
      )
      successMessage.value = 'Category created.'
    }
    editingCategoryId.value = null
    categoryForm.name = ''
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to save category.'
  } finally {
    busy.value = false
  }
}

async function removeCategory(category: Category) {
  if (!window.confirm(`Delete ${category.name}?`)) return
  clearFeedback()
  busy.value = true
  try {
    await deleteCategory(category.id)
    categories.value = categories.value.filter((item) => item.id !== category.id)
    successMessage.value = `${category.name} was deleted.`
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Unable to delete category.'
  } finally {
    busy.value = false
  }
}

function onDialogClose() {
  selectedProduct.value = null
}

onMounted(loadData)
</script>

<template>
  <div class="min-h-screen text-stone-900">
    <header class="border-b border-stone-200 bg-tangy-cream">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" class="flex items-center gap-3" @click.prevent="activePage = 'menu'">
          <span
            class="grid size-11 place-items-center rounded-full bg-tangy-red text-xl font-black text-white"
            aria-hidden="true"
          >T</span>
          <span>
            <span class="block text-xl font-black tracking-tight">TangyCo</span>
            <span class="block text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Italian kitchen</span>
          </span>
        </a>
        <nav aria-label="Main navigation" class="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            class="rounded-full px-4 py-2 text-sm font-bold transition hover:bg-white focus-visible:outline-2 focus-visible:outline-tangy-red"
            :aria-current="activePage === 'menu' ? 'page' : undefined"
            @click="activePage = 'menu'"
          >Menu</button>
          <button
            type="button"
            class="rounded-full bg-tangy-green px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangy-green"
            :aria-current="activePage === 'admin' ? 'page' : undefined"
            @click="activePage = 'admin'; clearFeedback()"
          >Manage menu</button>
        </nav>
      </div>
    </header>

    <template v-if="activePage === 'menu'">
      <section class="relative overflow-hidden bg-tangy-green text-white">
        <div class="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div class="max-w-2xl">
            <p class="mb-4 text-sm font-bold uppercase tracking-[0.28em] text-amber-200">Made with amore</p>
            <h1 class="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl">A little taste of Italy.</h1>
            <p class="mt-6 max-w-xl text-lg leading-8 text-emerald-50">
              Gather around the table for handmade favorites, fresh ingredients, and the recipes we love sharing.
            </p>
            <a href="#our-menu" class="mt-8 inline-flex rounded-full bg-amber-300 px-6 py-3 font-extrabold text-stone-900 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore our menu</a>
          </div>
          <div class="hidden justify-end md:flex" aria-hidden="true">
            <div class="grid size-72 place-items-center rounded-full border-[18px] border-amber-200/30 bg-tangy-red text-center shadow-2xl">
              <span class="px-8 text-4xl font-black leading-tight">Buono<br />da morire</span>
            </div>
          </div>
        </div>
      </section>

      <main id="our-menu" class="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div class="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p class="text-sm font-bold uppercase tracking-[0.22em] text-tangy-red">From our kitchen</p>
            <h2 class="mt-2 text-4xl font-black tracking-tight">The menu</h2>
          </div>
          <div class="grid gap-3 sm:grid-cols-[minmax(240px,1fr)_220px] md:w-[560px]">
            <div>
              <label for="menu-search" class="mb-1.5 block text-sm font-bold">Find a favorite</label>
              <input
                id="menu-search"
                v-model="search"
                type="search"
                placeholder="Search dishes..."
                class="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none transition placeholder:text-stone-400 focus:border-tangy-green focus:ring-2 focus:ring-tangy-green/20"
              />
            </div>
            <div>
              <label for="category-filter" class="mb-1.5 block text-sm font-bold">Category</label>
              <select id="category-filter" v-model="selectedCategory" class="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-tangy-green focus:ring-2 focus:ring-tangy-green/20">
                <option value="all">All categories</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
              </select>
            </div>
          </div>
        </div>

        <p v-if="errorMessage" role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-900">{{ errorMessage }}</p>
        <div v-if="loading" class="grid min-h-48 place-items-center" role="status" aria-live="polite">
          <div class="flex items-center gap-3 font-semibold text-stone-600">
            <span class="size-6 animate-spin rounded-full border-4 border-stone-200 border-t-tangy-green" aria-hidden="true"></span>
            Loading our menu...
          </div>
        </div>
        <div v-else-if="visibleProducts.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <button
            v-for="product in visibleProducts"
            :key="product.id"
            type="button"
            class="group overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tangy-green"
            :aria-label="`View ${product.name} details`"
            @click="selectedProduct = product"
          >
            <div class="aspect-[4/3] overflow-hidden bg-stone-100">
              <img :src="product.imageUrl" :alt="product.name" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
            </div>
            <div class="p-5">
              <div class="mb-2 flex items-start justify-between gap-3">
                <h3 class="text-xl font-extrabold">{{ product.name }}</h3>
                <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950">{{ categoryNames.get(product.categoryId) ?? 'Menu item' }}</span>
              </div>
              <p class="line-clamp-2 text-sm leading-6 text-stone-600">{{ product.description }}</p>
              <span class="mt-4 inline-flex text-sm font-bold text-tangy-red">View details <span class="ml-1" aria-hidden="true">→</span></span>
            </div>
          </button>
        </div>
        <div v-else-if="!errorMessage" class="rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-14 text-center">
          <p class="text-xl font-bold">No dishes found</p>
          <p class="mt-2 text-stone-600">Try another search or choose a different category.</p>
        </div>
      </main>
    </template>

    <main v-else class="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-8">
      <div class="mb-8">
        <p class="text-sm font-bold uppercase tracking-[0.22em] text-tangy-red">Restaurant workspace</p>
        <h1 class="mt-2 text-4xl font-black tracking-tight">Manage the menu</h1>
        <p class="mt-3 max-w-3xl text-stone-600">Create and update the dishes and categories shown to customers.</p>
      </div>
      <div class="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">
        <strong>Administrator access is not enabled yet.</strong> Firestore rules currently allow reads but block all client writes until authenticated admin access is implemented.
      </div>
      <p v-if="errorMessage" role="alert" class="mb-5 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-900">{{ errorMessage }}</p>
      <p v-if="successMessage" role="status" class="mb-5 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-900">{{ successMessage }}</p>

      <div class="mb-6 flex gap-2 border-b border-stone-200">
        <button type="button" class="border-b-2 px-4 py-3 text-sm font-bold" :class="adminTab === 'products' ? 'border-tangy-red text-tangy-red' : 'border-transparent text-stone-500'" @click="adminTab = 'products'; clearFeedback()">Products</button>
        <button type="button" class="border-b-2 px-4 py-3 text-sm font-bold" :class="adminTab === 'categories' ? 'border-tangy-red text-tangy-red' : 'border-transparent text-stone-500'" @click="adminTab = 'categories'; clearFeedback()">Categories</button>
      </div>

      <div v-if="adminTab === 'products'" class="grid gap-8 lg:grid-cols-[minmax(280px,0.8fr)_1.2fr]">
        <form class="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200" @submit.prevent="saveProduct">
          <h2 class="text-xl font-extrabold">{{ editingProductId ? 'Edit product' : 'Add a product' }}</h2>
          <div class="mt-5 grid gap-4">
            <div>
              <label for="product-name" class="mb-1.5 block text-sm font-bold">Name</label>
              <input id="product-name" v-model="productForm.name" required maxlength="100" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 focus:border-tangy-green focus:outline-none focus:ring-2 focus:ring-tangy-green/20" />
            </div>
            <div>
              <label for="product-description" class="mb-1.5 block text-sm font-bold">Description</label>
              <textarea id="product-description" v-model="productForm.description" required maxlength="1000" rows="4" class="w-full resize-y rounded-lg border border-stone-300 px-3 py-2.5 focus:border-tangy-green focus:outline-none focus:ring-2 focus:ring-tangy-green/20"></textarea>
            </div>
            <div>
              <label for="product-category" class="mb-1.5 block text-sm font-bold">Category</label>
              <select id="product-category" v-model="productForm.categoryId" required class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 focus:border-tangy-green focus:outline-none focus:ring-2 focus:ring-tangy-green/20">
                <option disabled value="">Choose a category</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">{{ category.name }}</option>
              </select>
            </div>
            <div>
              <label for="product-image" class="mb-1.5 block text-sm font-bold">Image URL</label>
              <input id="product-image" v-model="productForm.imageUrl" type="url" required class="w-full rounded-lg border border-stone-300 px-3 py-2.5 focus:border-tangy-green focus:outline-none focus:ring-2 focus:ring-tangy-green/20" />
            </div>
          </div>
          <div class="mt-5 flex flex-wrap gap-3">
            <button type="submit" :disabled="busy" class="rounded-full bg-tangy-green px-5 py-2.5 font-bold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50">{{ busy ? 'Saving...' : editingProductId ? 'Save changes' : 'Create product' }}</button>
            <button v-if="editingProductId" type="button" class="rounded-full border border-stone-300 px-5 py-2.5 font-bold hover:bg-stone-50" @click="resetProductForm">Cancel</button>
          </div>
        </form>

        <section aria-labelledby="product-list-heading">
          <h2 id="product-list-heading" class="mb-4 text-xl font-extrabold">Products <span class="text-stone-500">({{ products.length }})</span></h2>
          <div v-if="loading" role="status" class="rounded-xl bg-white p-6 text-stone-600">Loading products...</div>
          <div v-else-if="products.length" class="divide-y divide-stone-200 rounded-2xl bg-white px-5 shadow-sm ring-1 ring-stone-200">
            <article v-for="product in products" :key="product.id" class="flex items-center gap-4 py-4">
              <img :src="product.imageUrl" :alt="''" class="size-16 rounded-xl object-cover" loading="lazy" />
              <div class="min-w-0 flex-1">
                <h3 class="truncate font-bold">{{ product.name }}</h3>
                <p class="truncate text-sm text-stone-500">{{ categoryNames.get(product.categoryId) ?? 'Category unavailable' }}</p>
              </div>
              <button type="button" class="rounded-lg px-3 py-2 text-sm font-bold text-tangy-green hover:bg-emerald-50 disabled:opacity-50" :disabled="busy" @click="startEditingProduct(product)">Edit</button>
              <button type="button" class="rounded-lg px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-50 disabled:opacity-50" :disabled="busy" @click="removeProduct(product)">Delete</button>
            </article>
          </div>
          <p v-else class="rounded-xl bg-white p-6 text-stone-600">No products yet. Create the first one.</p>
        </section>
      </div>

      <div v-else class="grid gap-8 lg:grid-cols-[minmax(280px,0.8fr)_1.2fr]">
        <form class="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200" @submit.prevent="saveCategory">
          <h2 class="text-xl font-extrabold">{{ editingCategoryId ? 'Edit category' : 'Add a category' }}</h2>
          <label for="category-name" class="mb-1.5 mt-5 block text-sm font-bold">Name</label>
          <input id="category-name" v-model="categoryForm.name" required maxlength="60" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 focus:border-tangy-green focus:outline-none focus:ring-2 focus:ring-tangy-green/20" />
          <div class="mt-5 flex flex-wrap gap-3">
            <button type="submit" :disabled="busy" class="rounded-full bg-tangy-green px-5 py-2.5 font-bold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50">{{ busy ? 'Saving...' : editingCategoryId ? 'Save changes' : 'Create category' }}</button>
            <button v-if="editingCategoryId" type="button" class="rounded-full border border-stone-300 px-5 py-2.5 font-bold hover:bg-stone-50" @click="editingCategoryId = null; categoryForm.name = ''">Cancel</button>
          </div>
        </form>

        <section aria-labelledby="category-list-heading">
          <h2 id="category-list-heading" class="mb-4 text-xl font-extrabold">Categories <span class="text-stone-500">({{ categories.length }})</span></h2>
          <div class="divide-y divide-stone-200 rounded-2xl bg-white px-5 shadow-sm ring-1 ring-stone-200">
            <article v-for="category in categories" :key="category.id" class="flex items-center gap-3 py-4">
              <h3 class="flex-1 font-bold">{{ category.name }}</h3>
              <button type="button" class="rounded-lg px-3 py-2 text-sm font-bold text-tangy-green hover:bg-emerald-50 disabled:opacity-50" :disabled="busy" @click="startEditingCategory(category)">Edit</button>
              <button type="button" class="rounded-lg px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-50 disabled:opacity-50" :disabled="busy" @click="removeCategory(category)">Delete</button>
            </article>
            <p v-if="!categories.length" class="py-5 text-stone-600">No categories yet. Create the first one.</p>
          </div>
        </section>
      </div>
    </main>

    <dialog
      ref="detailsDialog"
      class="m-auto w-[min(92vw,760px)] max-w-none overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-stone-950/70"
      aria-labelledby="product-detail-title"
      @close="onDialogClose"
    >
      <template v-if="selectedProduct">
        <div class="grid md:grid-cols-2">
          <div class="min-h-64 bg-stone-100">
            <img :src="selectedProduct.imageUrl" :alt="selectedProduct.name" class="h-full max-h-[70vh] min-h-64 w-full object-cover" />
          </div>
          <div class="p-6 sm:p-8">
            <div class="flex items-start justify-between gap-4">
              <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-950">{{ categoryNames.get(selectedProduct.categoryId) ?? 'Menu item' }}</span>
              <button type="button" aria-label="Close product details" class="grid size-10 shrink-0 place-items-center rounded-full bg-stone-100 text-xl font-bold hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-tangy-green" @click="detailsDialog?.close()">×</button>
            </div>
            <h2 id="product-detail-title" class="mt-8 text-3xl font-black">{{ selectedProduct.name }}</h2>
            <p class="mt-4 leading-7 text-stone-600">{{ selectedProduct.description }}</p>
            <button type="button" class="mt-8 rounded-full bg-tangy-red px-6 py-3 font-bold text-white hover:bg-red-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangy-red" @click="detailsDialog?.close()">Back to the menu</button>
          </div>
        </div>
      </template>
    </dialog>

    <footer class="bg-stone-900 px-5 py-8 text-center text-sm text-stone-300">
      <p class="font-bold text-white">TangyCo Italian Kitchen</p>
      <p class="mt-1">Gather around something delicious.</p>
    </footer>
  </div>
</template>
