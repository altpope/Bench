<template>
  <div class="form-control w-full">
    <label class="label">
      <span class="label-text">Search Products</span>
    </label>
    <input
      type="text"
      placeholder="Search by name or description..."
      class="input input-bordered w-full"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  modelValue: string
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

defineProps<Props>()
defineEmits<Emits>()
</script>
