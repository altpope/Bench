<template>
  <form @submit.prevent="onSubmit" class="space-y-4">
    <div class="form-control">
      <label class="label">
        <span class="label-text font-semibold">Product Name *</span>
      </label>
      <input
        v-model="form.name"
        type="text"
        placeholder="Enter product name"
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
        <span class="label-text font-semibold">Description *</span>
      </label>
      <textarea
        v-model="form.description"
        placeholder="Enter product description"
        class="textarea textarea-bordered h-24"
        :class="{ 'textarea-error': errors.description }"
        required
      ></textarea>
      <label v-if="errors.description" class="label">
        <span class="label-text-alt text-error">{{ errors.description }}</span>
      </label>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="form-control">
        <label class="label">
          <span class="label-text font-semibold">Price *</span>
        </label>
        <input
          v-model.number="form.price"
          type="number"
          step="0.01"
          min="0"
          placeholder="0.00"
          class="input input-bordered"
          :class="{ 'input-error': errors.price }"
          required
        />
        <label v-if="errors.price" class="label">
          <span class="label-text-alt text-error">{{ errors.price }}</span>
        </label>
      </div>

      <div class="form-control">
        <label class="label">
          <span class="label-text font-semibold">Category *</span>
        </label>
        <select
          v-model="form.categoryId"
          class="select select-bordered"
          :class="{ 'select-error': errors.categoryId }"
          required
        >
          <option value="">Select a category</option>
          <option v-for="category in categories" :key="category.id" :value="category.id">
            {{ category.name }}
          </option>
        </select>
        <label v-if="errors.categoryId" class="label">
          <span class="label-text-alt text-error">{{ errors.categoryId }}</span>
        </label>
      </div>
    </div>

    <div class="form-control">
      <label class="label">
        <span class="label-text font-semibold">Image URL</span>
      </label>
      <input
        v-model="form.imageUrl"
        type="url"
        placeholder="https://example.com/image.jpg"
        class="input input-bordered"
        :class="{ 'input-error': errors.imageUrl }"
      />
      <label v-if="errors.imageUrl" class="label">
        <span class="label-text-alt text-error">{{ errors.imageUrl }}</span>
      </label>
    </div>

    <div class="form-control">
      <label class="label cursor-pointer">
        <span class="label-text font-semibold">Available</span>
        <input v-model="form.availability" type="checkbox" class="checkbox" />
      </label>
    </div>

    <div v-if="submitError" class="alert alert-error">
      <span>{{ submitError }}</span>
    </div>

    <div class="flex gap-2">
      <button type="submit" class="btn btn-primary" :disabled="loading">
        <span v-if="loading" class="loading loading-spinner loading-sm"></span>
        {{ isEditing ? 'Update Product' : 'Create Product' }}
      </button>
      <button type="button" class="btn btn-ghost" @click="onReset" :disabled="loading">
        {{ isEditing ? 'Cancel' : 'Clear' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { createProduct, updateProduct } from '@/services/productService'
import type { Category, FormErrors, Product } from '@/types'

interface Props {
  categories: Category[]
  initialData?: Product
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
  price: 0,
  categoryId: '',
  imageUrl: '',
  availability: true,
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
      price: data.price,
      categoryId: data.categoryId,
      imageUrl: data.imageUrl,
      availability: data.availability,
    }
  }
}, { immediate: true })

function validateForm(): boolean {
  errors.value = {}

  if (!form.value.name.trim()) {
    errors.value.name = 'Product name is required'
  }

  if (!form.value.description.trim()) {
    errors.value.description = 'Description is required'
  }

  if (form.value.price <= 0) {
    errors.value.price = 'Price must be greater than 0'
  }

  if (!form.value.categoryId) {
    errors.value.categoryId = 'Category is required'
  }

  if (form.value.imageUrl && !isValidUrl(form.value.imageUrl)) {
    errors.value.imageUrl = 'Please enter a valid URL'
  }

  return Object.keys(errors.value).length === 0
}

function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

async function onSubmit() {
  if (!validateForm()) return

  loading.value = true
  submitError.value = ''

  try {
    if (isEditing.value && props.initialData) {
      await updateProduct(props.initialData.id, {
        name: form.value.name,
        description: form.value.description,
        price: form.value.price,
        categoryId: form.value.categoryId,
        imageUrl: form.value.imageUrl,
        availability: form.value.availability,
      })
    } else {
      await createProduct({
        name: form.value.name,
        description: form.value.description,
        price: form.value.price,
        categoryId: form.value.categoryId,
        imageUrl: form.value.imageUrl,
        availability: form.value.availability,
      })
    }
    onReset()
    emit('success')
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'An error occurred'
    console.error('Error saving product:', err)
  } finally {
    loading.value = false
  }
}

function onReset() {
  form.value = { name: '', description: '', price: 0, categoryId: '', imageUrl: '', availability: true }
  errors.value = {}
  submitError.value = ''
  if (isEditing.value) {
    emit('cancel')
  }
}
</script>
