# Restaurant Website - Implementation Guide (AI Agent)

Quick reference for building the restaurant menu website. Follow this order for implementation.

---

## Technology Stack
- **Frontend:** Vue 3 + TypeScript + Vite
- **Database:** Firestore
- **Storage:** Firebase Storage
- **Styling:** Tailwind CSS + daisyUI
- **Config:** Environment variables via `.env.local`

---

## Phase 1: Setup & Configuration

### Task 1: Firebase & Environment Setup
- [ ] Create `src/config/firebase.ts` - initialize Firebase with env vars
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_DATABASE_URL`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`
- [ ] Create `.env.local` with all credentials (gitignored)
- [ ] No hardcoded Firebase config in source

### Task 2: Setup Tailwind CSS + daisyUI
- [ ] Install: `npm install -D tailwindcss postcss autoprefixer daisyui`
- [ ] Generate config: `npx tailwindcss init -p`
- [ ] Configure `tailwind.config.js` with daisyUI theme
- [ ] Import Tailwind in `src/main.css`
- [ ] Update `src/main.ts` to include Tailwind CSS

### Task 3: TypeScript Types
- [ ] Create `src/types/index.ts` with interfaces:
  ```typescript
  interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
    imageUrl: string;
    availability: boolean;
    createdAt: Date;
    updatedAt: Date;
  }

  interface Category {
    id: string;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
  }
  ```

### Task 4: Firebase Services
- [ ] Create `src/services/productService.ts`
  - `getProducts()` - fetch all products
  - `getProductById(id)` - fetch single product
  - `createProduct(data)` - add new product
  - `updateProduct(id, data)` - update product
  - `deleteProduct(id)` - delete product
- [ ] Create `src/services/categoryService.ts`
  - `getCategories()` - fetch all categories
  - `createCategory(data)` - add new category
  - `updateCategory(id, data)` - update category
  - `deleteCategory(id)` - delete category

---

## Phase 2: Menu Page (Customer View)

### Task 5: Product Display Page
- [ ] Create `src/pages/MenuPage.vue`
- [ ] On mount: fetch products + categories from Firebase
- [ ] Show loading spinner while fetching
- [ ] Show error message with retry button on failure
- [ ] Grid layout: responsive (3 desktop, 2 tablet, 1 mobile)
- [ ] Unsubscribe from listeners on unmount

### Task 6: Product Card Component
- [ ] Create `src/components/ProductCard.vue`
- [ ] Display: image, name, short description, price, category badge
- [ ] Click opens product details modal
- [ ] Responsive image sizing

### Task 7: Search Functionality
- [ ] Create `src/components/SearchBar.vue`
- [ ] Real-time filter on name + description (case-insensitive)
- [ ] Debounce search (300ms)
- [ ] Clear button to reset
- [ ] Show "No results" message when no matches

### Task 8: Category Filter
- [ ] Create `src/components/CategoryFilter.vue`
- [ ] Dropdown with all categories from Firestore
- [ ] "All" option as default
- [ ] Filters products by category
- [ ] Works with search filter combined

### Task 9: Product Details Modal
- [ ] Create `src/components/ProductModal.vue`
- [ ] Triggered by ProductCard click
- [ ] Display: full image, name, complete description, price, category
- [ ] Close button (X) + outside-click to close
- [ ] Prevent body scroll when open
- [ ] Responsive on mobile

### Task 10: Loading & Error States
- [ ] Create `src/components/LoadingSpinner.vue` - animated spinner
- [ ] Create `src/components/ErrorMessage.vue` - error display with retry
- [ ] Use in MenuPage for Firebase load states

---

## Phase 3: Admin CRUD Interface

### Task 11: Admin Page Structure
- [ ] Create `src/pages/AdminPage.vue`
- [ ] Route: `/admin`
- [ ] Two tabs/sections: Products & Categories
- [ ] Add nav link from main page (temporary until auth added)

### Task 12: Category Admin CRUD

#### Create Category Form
- [ ] Create `src/components/CategoryForm.vue`
- [ ] Inputs: name (required), description (optional)
- [ ] Validation: name required, unique
- [ ] Submit button, success/error feedback
- [ ] Clear form after success

#### List Categories
- [ ] Create `src/components/CategoryList.vue`
- [ ] Table/card view: name, description, product count, actions
- [ ] Edit button (opens form in edit mode)
- [ ] Delete button (shows confirmation)

#### Update Category
- [ ] Reuse CategoryForm with pre-populated data
- [ ] Validate unique name on update
- [ ] Success message

#### Delete Category
- [ ] Confirmation dialog showing category name + product count
- [ ] Logic: prevent if products exist OR prompt to reassign
- [ ] Success message

### Task 13: Product Admin CRUD

#### Create Product Form
- [ ] Create `src/components/ProductForm.vue`
- [ ] Inputs: name, description, price, category (dropdown from Firestore), image URL
- [ ] Validation: all fields required
- [ ] Category dropdown auto-populated from categories table
- [ ] Submit button, success/error feedback
- [ ] Clear form after success

#### List Products
- [ ] Create `src/components/ProductList.vue`
- [ ] Table/card view: name, category, price, availability, actions
- [ ] Edit button (opens form in edit mode)
- [ ] Delete button (shows confirmation)
- [ ] Pagination if 10+ products

#### Update Product
- [ ] Reuse ProductForm with pre-populated data
- [ ] Allow editing all fields
- [ ] Update timestamp on save
- [ ] Success message

#### Delete Product
- [ ] Confirmation dialog showing product name
- [ ] Delete from Firestore (+ Storage if applicable)
- [ ] Success message

---

## Phase 4: Polish & Validation

### Task 14: Responsive Design
- [ ] Test on mobile (375px), tablet (768px), desktop (1920px)
- [ ] All buttons touch-friendly (44x44px minimum)
- [ ] Modals responsive on all sizes
- [ ] Product grids responsive

### Task 15: Error Handling & Edge Cases
- [ ] Handle Firebase connection failures
- [ ] Handle duplicate category names on create/update
- [ ] Handle delete operations with proper confirmation
- [ ] Handle image loading errors
- [ ] Handle empty states (no products, no categories)

### Task 16: Performance
- [ ] Debounce search (300ms)
- [ ] Lazy load product images
- [ ] Unsubscribe from Firebase listeners properly
- [ ] Cache category list in state

---

## Acceptance Criteria Checklist

### Phase 1 Complete When:
- ✅ All products load from Firestore (no hardcoded data)
- ✅ Search filters by name/description in real-time
- ✅ Category dropdown with "All" option filters correctly
- ✅ Clicking product opens modal with full details
- ✅ Loading spinner shows during data fetch
- ✅ Error message shows on Firebase failure with retry button
- ✅ No Firebase credentials hardcoded (all in `.env.local`)
- ✅ Responsive on mobile/tablet/desktop

### Phase 2 Complete When:
- ✅ Admin can create new products (form validation)
- ✅ Admin can edit existing products (pre-populated form)
- ✅ Admin can delete products (with confirmation)
- ✅ Admin can create categories (name must be unique)
- ✅ Admin can edit categories
- ✅ Admin can delete categories (or reassign products)
- ✅ Category dropdown in product form pulls from Firestore
- ✅ All CRUD operations show success/error messages
- ✅ Tailwind + daisyUI styling applied throughout

---

## File Structure (After Implementation)

```
src/
├── config/
│   └── firebase.ts
├── components/
│   ├── ProductCard.vue
│   ├── ProductModal.vue
│   ├── SearchBar.vue
│   ├── CategoryFilter.vue
│   ├── LoadingSpinner.vue
│   ├── ErrorMessage.vue
│   ├── ProductForm.vue
│   ├── ProductList.vue
│   ├── CategoryForm.vue
│   └── CategoryList.vue
├── pages/
│   ├── MenuPage.vue
│   └── AdminPage.vue
├── services/
│   ├── productService.ts
│   └── categoryService.ts
├── types/
│   └── index.ts
├── App.vue
├── main.ts
└── main.css
```

---

## Command Reference

```bash
# Install dependencies
npm install

# Install Tailwind + daisyUI
npm install -D tailwindcss postcss autoprefixer daisyui

# Initialize Tailwind
npx tailwindcss init -p

# Dev server
npm run dev

# Build
npm run build

# Type check
npm run type-check

# Format
npm run format
```

---

## Notes for AI Agent

1. **Dependencies**: Only add `firebase`, `tailwindcss`, `postcss`, `autoprefixer`, `daisyui` as needed
2. **Environment Variables**: Create `.env.local` template but do not add real credentials
3. **Firebase Rules**: Document security rules (read public, write admin when auth added)
4. **Testing**: Add unit tests for services, integration tests for components
5. **Performance**: Debounce search, lazy load images, unsubscribe properly
6. **Accessibility**: Use semantic HTML, ARIA labels, keyboard navigation

---

**Start with Task 1-4 (Setup), then Phase 2 (Menu Page), then Phase 3 (Admin), then Phase 4 (Polish).**
