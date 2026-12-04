<template>
  <div class="space-y-4">
    <h3 class="text-lg font-semibold">Categories List</h3>

    <div v-if="loading" class="flex justify-center py-8">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="categories.length === 0" class="text-center py-8 text-base-content/70">
      No categories yet. Create one above!
    </div>

    <div v-else class="overflow-x-auto">
      <table class="table table-compact w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="category in categories" :key="category.id" class="hover">
            <td>
              <span class="font-semibold">{{ category.name }}</span>
            </td>
            <td class="max-w-xs truncate">
              {{ category.description || '-' }}
            </td>
            <td class="text-sm text-base-content/70">
              {{ formatDate(category.createdAt) }}
            </td>
            <td>
              <div class="flex gap-2">
                <button
                  class="btn btn-sm btn-ghost"
                  @click="onEdit(category)"
                  title="Edit category"
                >
                  ✎
                </button>
                <button
                  class="btn btn-sm btn-ghost btn-error"
                  @click="onDelete(category)"
                  title="Delete category"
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
        <h3 class="font-bold text-lg">Delete Category?</h3>
        <p class="py-4">
          Are you sure you want to delete "<span class="font-semibold">{{ categoryToDelete?.name }}</span>"?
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
import { deleteCategory } from '@/services/categoryService'
import type { Category } from '@/types'

interface Props {
  categories: Category[]
  loading?: boolean
}

interface Emits {
  (e: 'edit', category: Category): void
  (e: 'refresh'): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const showDeleteConfirm = ref<boolean>(false)
const categoryToDelete = ref<Category | null>(null)
const deleteLoading = ref<boolean>(false)

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function onEdit(category: Category) {
  emit('edit', category)
}

function onDelete(category: Category) {
  categoryToDelete.value = category
  showDeleteConfirm.value = true
}

async function confirmDelete() {
  if (!categoryToDelete.value) return

  deleteLoading.value = true
  try {
    await deleteCategory(categoryToDelete.value.id)
    showDeleteConfirm.value = false
    categoryToDelete.value = null
    emit('refresh')
  } catch (err) {
    console.error('Error deleting category:', err)
    alert(err instanceof Error ? err.message : 'Failed to delete category')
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
