# Admin Interface Requirements

## Admin Page Structure

**File: `src/pages/AdminPage.vue`**

Create a page with two tabs: "Manage Categories" and "Manage Products"

Each tab should display:
1. A form to CREATE new items
2. A table/list to READ, UPDATE, and DELETE existing items

---

## Category Management

### Category Form Component
**File: `src/components/admin/CategoryForm.vue`**

Fields:
- Input: Category Name (required, text)
- Textarea: Description (optional)
- Button: "Create Category" or "Update Category" (depends on edit mode)
- Display validation errors
- Show success message after submit
- Clear form after successful creation

### Category List Component
**File: `src/components/admin/CategoryList.vue`**

Table with columns:
- Name
- Description
- Product Count (use categoryService.getProductCountByCategory)
- Actions (Edit button, Delete button)

Edit button: Opens form in edit mode with pre-populated data
Delete button: Shows confirmation dialog with category name

---

## Product Management

### Product Form Component
**File: `src/components/admin/ProductForm.vue`**

Fields:
- Input: Product Name (required)
- Textarea: Product Description (required)
- Input: Price (required, number, min 0)
- Select: Category (required, options from Firestore categories)
- Input: Image URL (required, text)
- Checkbox: Availability (default checked)
- Buttons: "Create Product" or "Update Product"
- Display validation errors
- Show success message
- Clear form after success

### Product List Component
**File: `src/components/admin/ProductList.vue`**

Table with columns:
- Product Name
- Category Name
- Price
- Availability (checkmark/X)
- Actions (Edit, Delete)

Edit button: Opens form in edit mode with pre-populated data
Delete button: Shows confirmation dialog

Pagination: Show 10 products per page if more than 10 exist

---

## Admin Page Implementation

```vue
<template>
  <div class="min-h-screen bg-base-200">
    <!-- Header -->
    <div class="bg-primary text-primary-content py-8 px-4">
      <div class="container mx-auto max-w-6xl">
        <h1 class="text-4xl font-bold">Admin Dashboard</h1>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mx-auto max-w-6xl px-4 py-8">
      <div class="tabs tabs-bordered">
        <!-- Categories Tab -->
        <input type="radio" name="admin-tabs" role="tab" class="tab" aria-label="Manage Categories" />
        <div role="tabpanel" class="tab-content p-4">
          <h2 class="text-2xl font-bold mb-4">Categories</h2>
          <!-- Category Form Here -->
          <!-- Category List Here -->
        </div>

        <!-- Products Tab -->
        <input type="radio" name="admin-tabs" role="tab" class="tab" aria-label="Manage Products" />
        <div role="tabpanel" class="tab-content p-4">
          <h2 class="text-2xl font-bold mb-4">Products</h2>
          <!-- Product Form Here -->
          <!-- Product List Here -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import CategoryForm from '@/components/admin/CategoryForm.vue'
import CategoryList from '@/components/admin/CategoryList.vue'
import ProductForm from '@/components/admin/ProductForm.vue'
import ProductList from '@/components/admin/ProductList.vue'

// State management for forms (edit mode, refresh triggers, etc.)
const refreshCategories = ref(0)
const refreshProducts = ref(0)
const editingCategory = ref(null)
const editingProduct = ref(null)

function handleCategoryCreated() {
  refreshCategories.value++
  editingCategory.value = null
}

function handleCategoryUpdated() {
  refreshCategories.value++
  editingCategory.value = null
}

function handleProductCreated() {
  refreshProducts.value++
  editingProduct.value = null
}

function handleProductUpdated() {
  refreshProducts.value++
  editingProduct.value = null
}
</script>
```

---

## Validation Rules

### Categories
- Name: Required, non-empty, must be unique
- Description: Optional
- Cannot delete if products exist in category (show error message)

### Products
- Name: Required, non-empty
- Description: Required, non-empty
- Price: Required, must be positive number
- Category: Required, must be valid category ID
- Image URL: Required, should be valid URL format
- Availability: Optional (default true)

---

## Form Errors Display

Show errors above form fields:
```vue
<div v-if="errors.name" class="alert alert-error">
  {{ errors.name }}
</div>
```

---

## Confirmation Dialogs

For delete operations, show daisyUI modal:
```vue
<div class="modal modal-open">
  <div class="modal-box">
    <h3 class="font-bold text-lg">Confirm Delete</h3>
    <p class="py-4">Are you sure you want to delete this {{ itemType }}?</p>
    <p class="text-sm text-gray-600">{{ itemName }}</p>
    <div class="modal-action">
      <button class="btn" @click="closeModal">Cancel</button>
      <button class="btn btn-error" @click="confirmDelete">Delete</button>
    </div>
  </div>
</div>
```

---

## Success/Error Toasts

Display feedback using daisyUI alerts or toast:
- Create success: "Category/Product created successfully"
- Update success: "Category/Product updated successfully"
- Delete success: "Category/Product deleted successfully"
- Error messages: Show specific error details

---

## Navigation

Add link to admin page in main App.vue:
```vue
<router-link to="/admin" class="btn btn-ghost">Admin</router-link>
```

Note: This will be hidden behind login in future phase.

---

## Component Structure Summary

```
AdminPage.vue
├── CategoryForm.vue
├── CategoryList.vue
├── ProductForm.vue
└── ProductList.vue
```

Each component handles its own state, errors, and Firebase calls.
