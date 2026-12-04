# Quick Execution Guide for AI Agent

**TL;DR - What to build, in order**

---

## Step 1: Setup (30 minutes)

```bash
npm install firebase
npm install -D tailwindcss postcss autoprefixer daisyui
npx tailwindcss init -p
```

Create these files:
1. `.env.local` - Firebase credentials (see COMPLETE_REQUIREMENTS doc)
2. `src/config/firebase.ts` - Initialize Firebase
3. `src/types/index.ts` - Type definitions (Product, Category interfaces)
4. `src/main.css` - Add Tailwind directives
5. `tailwind.config.js` - Configure daisyUI theme
6. `src/services/productService.ts` - Firebase CRUD for products
7. `src/services/categoryService.ts` - Firebase CRUD for categories

---

## Step 2: Menu Page (45 minutes)

Create components:
1. `src/composables/useMenuState.ts` - State management (products, categories, search, filters)
2. `src/components/LoadingSpinner.vue` - Loading state
3. `src/components/ErrorMessage.vue` - Error display with retry
4. `src/components/SearchBar.vue` - Search input (filters by name + description)
5. `src/components/CategoryFilter.vue` - Category dropdown (with "All" option)
6. `src/components/ProductCard.vue` - Product display card (click to open modal)
7. `src/components/ProductModal.vue` - Product details modal
8. `src/pages/MenuPage.vue` - Main menu page (brings everything together)

Requirements:
- Load all products and categories from Firestore on mount
- Show spinner while loading
- Show error message if load fails
- Filter by search + category (both work together)
- Responsive grid: 1 col mobile, 2 tablet, 3 desktop
- Modal closes on X, close button, or outside click

---

## Step 3: Admin Interface (60 minutes)

Create components:
1. `src/components/admin/CategoryForm.vue` - Create/Edit category form
   - Inputs: name (required), description (optional)
   - Validation: name must be unique
   - Submit button (Create or Update based on edit mode)

2. `src/components/admin/CategoryList.vue` - List all categories
   - Table: name, description, product count, edit button, delete button
   - Delete shows confirmation dialog
   - Edit button opens form with pre-filled data

3. `src/components/admin/ProductForm.vue` - Create/Edit product form
   - Inputs: name, description, price, category dropdown, image URL, availability checkbox
   - All fields required except description
   - Category dropdown loads from Firestore
   - Submit button (Create or Update)

4. `src/components/admin/ProductList.vue` - List all products
   - Table: name, category, price, availability, edit button, delete button
   - Pagination if more than 10 items
   - Delete shows confirmation
   - Edit opens form with pre-filled data

5. `src/pages/AdminPage.vue` - Admin dashboard
   - Two tabs: "Manage Categories" and "Manage Products"
   - Tab 1: CategoryForm + CategoryList
   - Tab 2: ProductForm + ProductList

Requirements:
- Forms show validation errors
- Forms clear after successful submit
- Show success toast/message after operations
- Delete operations require confirmation
- Category name must be unique
- Cannot delete category if products exist (show error)
- Responsive design

---

## Step 4: Testing & Polish (30 minutes)

Test these scenarios:
1. Load menu page - products display correctly
2. Search - filters products by name and description
3. Category filter - filters by selected category, "All" shows all
4. Product modal - opens/closes correctly, shows full details
5. Loading state - spinner shows while fetching
6. Error state - error message shows, retry button works
7. Admin - create category, verify it appears in product form dropdown
8. Admin - create product with that category, verify it appears on menu
9. Admin - edit category, verify name updates
10. Admin - edit product, verify all fields update
11. Admin - delete with confirmation, verify item removed
12. Mobile - test responsive design on 375px viewport
13. No console errors - check dev console for errors

---

## Checklist for AI Agent

Setup Phase:
- [ ] Firebase installed and configured
- [ ] Environment variables in .env.local (not in source)
- [ ] Tailwind CSS + daisyUI installed
- [ ] Type definitions created
- [ ] Firebase services created (product and category CRUD)

Menu Page Phase:
- [ ] Components created (Spinner, Error, Search, Filter, Card, Modal)
- [ ] MenuPage created with all features
- [ ] Composable handles state correctly
- [ ] Real-time search works
- [ ] Category filter with "All" option works
- [ ] Modal displays full product details
- [ ] Responsive design works
- [ ] No console errors

Admin Phase:
- [ ] Admin page has two tabs
- [ ] Category form creates categories
- [ ] Category list displays all categories
- [ ] Category edit updates category
- [ ] Category delete removes category with confirmation
- [ ] Product form creates products
- [ ] Product list displays all products
- [ ] Product edit updates product
- [ ] Product delete removes product with confirmation
- [ ] Category dropdown in product form loads from Firestore
- [ ] Form validation works
- [ ] Success messages show

Final Phase:
- [ ] Responsive on mobile (375px), tablet (768px), desktop
- [ ] No console errors
- [ ] All TypeScript properly typed
- [ ] Code is clean and organized
- [ ] Can search and filter on menu page
- [ ] Can create/edit/delete products and categories from admin
- [ ] Firebase calls only use env variables

---

## Expected Time: 2-3 hours total

Setup: 30 min
Menu Page: 45 min
Admin: 60 min
Testing: 30 min

---

## Key Technologies Used

- Vue 3 Composition API
- TypeScript
- Firebase Firestore (CRUD)
- Tailwind CSS (styling)
- daisyUI (components)

---

## Success = When All Checklist Items Are Done

No partial implementations. Each component must work end-to-end before moving to the next.

**Start with setup. Test each component as you build it.**
