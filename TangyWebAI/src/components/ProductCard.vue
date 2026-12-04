<template>
  <div class="card bg-base-100 shadow-lg cursor-pointer hover:shadow-xl transition-shadow" @click="onViewDetails">
    <figure v-if="product.imageUrl" class="relative w-full h-48 overflow-hidden bg-base-200">
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="w-full h-full object-cover hover:scale-110 transition-transform"
      />
    </figure>
    <figure v-else class="relative w-full h-48 bg-base-200 flex items-center justify-center">
      <svg
        class="w-12 h-12 text-base-300"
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
    <div class="card-body p-4">
      <h2 class="card-title text-lg">{{ props.product.name }}</h2>
      <p class="text-sm text-base-content/70 line-clamp-2">
        {{ props.product.description }}
      </p>
      <div class="flex justify-between items-center mt-2">
        <span class="text-xl font-bold text-primary">${{ props.product.price.toFixed(2) }}</span>
        <span v-if="props.product.availability" class="badge badge-success">Available</span>
        <span v-else class="badge badge-error">Unavailable</span>
      </div>
      <div class="card-actions justify-end mt-4">
        <button class="btn btn-primary btn-sm">View Details</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types'

interface Props {
  product: Product
}

interface Emits {
  (e: 'view-details', product: Product): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

function onViewDetails() {
  emit('view-details', props.product)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
