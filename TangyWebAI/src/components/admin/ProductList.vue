<template>
  <div class="space-y-4">
    <h3 class="text-lg font-semibold">Products List</h3>

    <div v-if="loading" class="flex justify-center py-8">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="products.length === 0" class="text-center py-8 text-base-content/70">
      No products yet. Create one above!
    </div>

    <div v-else class="overflow-x-auto">
      <table class="table table-compact w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Availability</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id" class="hover">
            <td>
              <span class="font-semibold">{{ product.name }}</span>
            </td>
            <td>
              <span class="badge badge-outline">{{ getCategoryName(product.categoryId) }}</span>
            </td>
            <td>
              <span class="font-semibold text-primary">${{ product.price.toFixed(2) }}</span>
            </td>
            <td>
              <span v-if="product.availability" class="badge badge-success">Available</span>
              <span v-else class="badge badge-error">Unavailable</span>
            </td>
            <td class="text-sm text-base-content/70">
              {{ formatDate(product.createdAt) }}
            </td>
            <td>
              <div class="flex gap-2">
                <button
                  class="btn btn-sm btn-ghost"
                  @click="onEdit(product)"
                  title="Edit product"
                >
                  ✎
                </button>
                <button
                  class="btn btn-sm btn-ghost btn-error"
                  @click="onDelete(product)"
                  title="Delete product"
                >
                  ✕
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Confirm Delete Modal -->
    <div class="modal" :class="{ 'modal-open': showDeleteConfirm }">
      <div class="modal-box">
        <h3 class="font-bold text-lg">Delete Product?</h3>
        <p class="py-4">
          Are you sure you want to delete "<span class="font-semibold">{{ productToDelete?.name }}</span>"?
        </p>
        <div class="modal-action">
          <button class="btn" @click="showDeleteConfirm = false">Cancel</button>
          <button class="btn btn-error" @click="confirmDelete" :disabled="deleteLoading">
            <span v-if="deleteLoading" class="loading loading-spinner loading-sm"></span>
            Delete
          </button>
        </div>
      </div>
      <div class="modal-backdrop" @click="showDeleteConfirm = false"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { deleteProduct } from '@/services/productService'
import type { Category, Product } from '@/types'

interface Props {
  products: Product[]
  categories: Category[]
  loading?: boolean
}

interface Emits {
  (e: 'edit', product: Product): void
  (e: 'refresh'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const showDeleteConfirm = ref<boolean>(false)
const productToDelete = ref<Product | null>(null)
const deleteLoading = ref<boolean>(false)

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function getCategoryName(categoryId: string): string {
  const category = props.categories.find(c => c.id === categoryId)
  return category?.name || 'Unknown'
}

function onEdit(product: Product) {
  emit('edit', product)
}

function onDelete(product: Product) {
  productToDelete.value = product
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  if (!productToDelete.value) return

  deleteLoading.value = true
  try {
    await deleteProduct(productToDelete.value.id)
    showDeleteConfirm.value = false
    productToDelete.value = null
    emit('refresh')
  } catch (err) {
    console.error('Error deleting product:', err)
    alert(err instanceof Error ? err.message : 'Failed to delete product')
  } finally {
    deleteLoading.value = false
  }
}
</script>

<style scoped>
.modal {
  display: none;
  align-items: flex-end;
  justify-content: center;
  overflow-y: auto;
  position: fixed;
  inset: 0;
  z-index: 999;
  background-color: rgba(0, 0, 0, 0.5);
}

.modal-open {
  display: flex;
}
</style>
