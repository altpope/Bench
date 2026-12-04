<template>
  <div class="form-control w-full">
    <label class="label">
      <span class="label-text">Filter by Category</span>
    </label>
    <select
      class="select select-bordered w-full"
      :value="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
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
import type { Category } from '@/types'

interface Props {
  modelValue: string
  categories: Category[]
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

defineProps<Props>()
defineEmits<Emits>()
</script>
