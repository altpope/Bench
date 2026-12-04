<template>
  <div v-if="product" class="modal" :class="{ 'modal-open': isOpen }">
    <div class="modal-box w-11/12 max-w-2xl">
      <div class="flex justify-between items-start mb-4">
        <h3 class="font-bold text-2xl">{{ product.name }}</h3>
        <button
          class="btn btn-sm btn-circle btn-ghost"
          @click="onClose"
        >
          ✕
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <figure v-if="product.imageUrl" class="w-full h-64 bg-base-200 rounded-lg overflow-hidden">
            <img
              :src="product.imageUrl"
              :alt="product.name"
              class="w-full h-full object-cover"
            />
          </figure>
          <figure v-else class="w-full h-64 bg-base-200 rounded-lg flex items-center justify-center">
            <svg
              class="w-16 h-16 text-base-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </figure>
        </div>

        <div class="flex flex-col justify-between">
          <div>
            <div class="mb-4">
              <p class="text-sm text-base-content/70 mb-2">Description</p>
              <p class="text-base">{{ product.description }}</p>
            </div>

            <div class="mb-4">
              <p class="text-sm text-base-content/70 mb-2">Price</p>
              <p class="text-3xl font-bold text-primary">${{ product.price.toFixed(2) }}</p>
            </div>

            <div class="mb-4">
              <p class="text-sm text-base-content/70 mb-2">Availability</p>
              <div>
                <span v-if="product.availability" class="badge badge-success badge-lg">
                  Available
                </span>
                <span v-else class="badge badge-error badge-lg">
                  Out of Stock
                </span>
              </div>
            </div>
          </div>

          <div class="text-xs text-base-content/50">
            <p>Last updated: {{ formatDate(product.updatedAt) }}</p>
          </div>
        </div>
      </div>

      <div class="modal-action">
        <button class="btn btn-primary" @click="onClose">Close</button>
      </div>
    </div>
    <div class="modal-backdrop" @click="onClose"></div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types'

interface Props {
  product: Product | null
  isOpen: boolean
}

interface Emits {
  (e: 'close'): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

function onClose() {
  emit('close')
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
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
