<template>
  <form @submit.prevent="onSubmit" class="space-y-4">
    <div class="form-control">
      <label class="label">
        <span class="label-text font-semibold">Category Name *</span>
      </label>
      <input
        v-model="form.name"
        type="text"
        placeholder="Enter category name"
        class="input input-bordered"
        :class="{ 'input-error': errors.name }"
        required
      />
      <label v-if="errors.name" class="label">
        <span class="label-text-alt text-error">{{ errors.name }}</span>
      </label>
    </div>

    <div class="form-control">
      <label class="label">
        <span class="label-text font-semibold">Description</span>
      </label>
      <textarea
        v-model="form.description"
        placeholder="Enter category description (optional)"
        class="textarea textarea-bordered h-24"
        :class="{ 'textarea-error': errors.description }"
      ></textarea>
      <label v-if="errors.description" class="label">
        <span class="label-text-alt text-error">{{ errors.description }}</span>
      </label>
    </div>

    <div v-if="submitError" class="alert alert-error">
      <span>{{ submitError }}</span>
    </div>

    <div class="flex gap-2">
      <button type="submit" class="btn btn-primary" :disabled="loading">
        <span v-if="loading" class="loading loading-spinner loading-sm"></span>
        {{ isEditing ? 'Update Category' : 'Create Category' }}
      </button>
      <button type="button" class="btn btn-ghost" @click="onReset" :disabled="loading">
        {{ isEditing ? 'Cancel' : 'Clear' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { createCategory, updateCategory } from '@/services/categoryService'
import type { Category, FormErrors } from '@/types'

interface Props {
  initialData?: Category
}

interface Emits {
  (e: 'success'): void
  (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const form = ref({
  name: '',
  description: '',
})

const errors = ref<FormErrors>({})
const submitError = ref<string>('')
const loading = ref<boolean>(false)

const isEditing = computed(() => !!props.initialData)

watch(() => props.initialData, (data) => {
  if (data) {
    form.value = {
      name: data.name,
      description: data.description,
    }
  }
}, { immediate: true })

function validateForm(): boolean {
  errors.value = {}

  if (!form.value.name.trim()) {
    errors.value.name = 'Category name is required'
  }

  return Object.keys(errors.value).length === 0
}

async function onSubmit() {
  if (!validateForm()) return

  loading.value = true
  submitError.value = ''

  try {
    if (isEditing.value && props.initialData) {
      await updateCategory(props.initialData.id, {
        name: form.value.name,
        description: form.value.description,
      })
    } else {
      await createCategory({
        name: form.value.name,
        description: form.value.description,
      })
    }
    onReset()
    emit('success')
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'An error occurred'
    console.error('Error saving category:', err)
  } finally {
    loading.value = false
  }
}

function onReset() {
  form.value = { name: '', description: '' }
  errors.value = {}
  submitError.value = ''
  if (isEditing.value) {
    emit('cancel')
  }
}
</script>
