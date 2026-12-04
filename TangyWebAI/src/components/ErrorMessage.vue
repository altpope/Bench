<template>
  <div class="alert alert-error shadow-lg">
    <div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="stroke-current flex-shrink-0 h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M10 14l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2m2-2l2 2m2-2l2-2m0 0l2-2m-2 2l2-2m-2 2l-2 2m2-2l2 2"
        />
      </svg>
      <span>{{ message }}</span>
    </div>
    <div class="flex-none">
      <button class="btn btn-sm btn-ghost" @click="onRetry">Retry</button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  message?: string
}

interface Emits {
  (e: 'retry'): void
}

withDefaults(defineProps<Props>(), {
  message: 'An error occurred. Please try again.',
})

const emit = defineEmits<Emits>()

function onRetry() {
  emit('retry')
}
</script>
