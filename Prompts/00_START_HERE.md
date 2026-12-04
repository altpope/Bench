# RESTAURANT WEBSITE - COMPLETE REQUIREMENTS FOR AI AGENT

**Start reading here. This document lists all requirements to pass to the AI agent.**

---

## Quick Overview

You are building a Vue 3 restaurant menu website with Firebase backend.

**Features:**
1. Customer menu page with product display, search, filtering
2. Admin CRUD interface for products and categories
3. All powered by Firebase Firestore
4. Styled with Tailwind CSS + daisyUI

**Key Constraints:**
- NO hardcoded Firebase credentials (use .env.local)
- ALL data from Firebase (no mock data)
- Responsive design (mobile, tablet, desktop)
- Loading spinners and error messages required

---

## Documents to Review (In This Order)

### 1. **00_START_HERE.md** (This file)
   Quick overview and document guide

### 2. **COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md** (MAIN DOCUMENT)
   - Part 1: Setup & Configuration
   - Part 2: Customer Menu Page
   - Complete code examples and components

### 3. **ADMIN_INTERFACE_REQUIREMENTS.md**
   - Admin page structure
   - Category and Product CRUD requirements
   - Form validation rules
   - Confirmation dialogs

### 4. **IMPLEMENTATION_GUIDE.md** (Optional - Quick Reference)
   - Task breakdown
   - Acceptance criteria
   - Implementation order

---

## What the AI Agent Needs to Do

### Phase 1: Setup (Tasks 1-5)
1. Install Firebase and Tailwind CSS packages
2. Configure Tailwind CSS + daisyUI
3. Create environment variables file (.env.local)
4. Create Firebase configuration module
5. Create TypeScript type definitions
6. Create Firebase service modules (products, categories)

### Phase 2: Build Menu Page (Tasks 6-11)
1. Create useMenuState composable for state management
2. Create LoadingSpinner component
3. Create ErrorMessage component
4. Create SearchBar component
5. Create CategoryFilter component
6. Create ProductCard component
7. Create ProductModal component
8. Create MenuPage.vue main page

### Phase 3: Build Admin Interface (Tasks 12-15)
1. Create AdminPage.vue with two tabs
2. Build CategoryForm and CategoryList components
3. Build ProductForm and ProductList components
4. Add all CRUD functionality
5. Add validation and error handling

### Phase 4: Polish & Testing (Tasks 16-18)
1. Test responsive design
2. Test all functionality
3. Test error handling

---

## Important Requirements

### Environment Variables
Create `.env.local` file with:
```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_DATABASE_URL=your_database_url
```

**CRITICAL**: Do NOT hardcode these in source files. Load from `import.meta.env.VITE_*`

### Firebase Collections
Two Firestore collections are required:

**Collection: `categories`**
```
{
  id: string (auto-generated),
  name: string,
  description: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

**Collection: `products`**
```
{
  id: string (auto-generated),
  name: string,
  description: string,
  price: number,
  categoryId: string (foreign key to categories),
  imageUrl: string,
  availability: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Styling Approach
- Use Tailwind CSS utilities for all custom styling
- Use daisyUI components for modals, forms, tables, buttons
- No CSS files needed (Tailwind classes handle everything)
- Responsive: mobile-first (1 col → 2 cols → 3 cols)

### Key Features

**Menu Page Must Have:**
- Product grid with responsive layout
- Search that filters by name + description (real-time)
- Category dropdown with "All" option
- Click product to open detail modal
- Loading spinner while fetching data
- Error message if Firebase load fails
- Beautiful UI with Tailwind + daisyUI

**Admin Page Must Have:**
- Two tabs: Categories and Products
- Create form + list table in each tab
- Full CRUD: Create, Read, Update, Delete
- Form validation with error messages
- Confirmation dialogs for delete
- Success messages after operations
- Category dropdown in product form pulls from Firestore

---

## File Structure (After Completion)

```
src/
├── components/
│   ├── SearchBar.vue
│   ├── CategoryFilter.vue
│   ├── ProductCard.vue
│   ├── ProductModal.vue
│   ├── LoadingSpinner.vue
│   ├── ErrorMessage.vue
│   └── admin/
│       ├── CategoryForm.vue
│       ├── CategoryList.vue
│       ├── ProductForm.vue
│       └── ProductList.vue
├── config/
│   └── firebase.ts
├── composables/
│   └── useMenuState.ts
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

## Commands to Run

```bash
# Install base packages
npm install

# Install Firebase and Tailwind
npm install firebase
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

## Acceptance Criteria - Project Complete When:

✅ Setup Phase:
- [ ] Firebase configured with environment variables
- [ ] No hardcoded credentials in source
- [ ] Tailwind CSS + daisyUI installed and working
- [ ] Type definitions created

✅ Menu Page Phase:
- [ ] Products load from Firestore
- [ ] Search filters by name and description in real-time
- [ ] Category filter with "All" option works
- [ ] Clicking product opens detail modal
- [ ] Loading spinner shows during fetch
- [ ] Error message shows with retry button on failure
- [ ] Responsive on mobile/tablet/desktop

✅ Admin Phase:
- [ ] Admin page has two tabs (Categories and Products)
- [ ] Can CREATE category (form validation, unique name)
- [ ] Can CREATE product (all fields required, category dropdown from Firestore)
- [ ] Can READ/LIST both categories and products
- [ ] Can UPDATE both categories and products (forms pre-populated)
- [ ] Can DELETE both (with confirmation dialogs)
- [ ] Form errors display clearly
- [ ] Success messages show after operations
- [ ] Responsive design

✅ Quality:
- [ ] No console errors
- [ ] All TypeScript types properly defined
- [ ] Code is modular and well-organized
- [ ] Comments explain complex logic
- [ ] No unused imports

---

## Notes for AI Agent

1. **Read COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md first** - it has setup and Part 1
2. **Then read ADMIN_INTERFACE_REQUIREMENTS.md** - it has Part 2
3. Build in this order: Setup → Menu Page → Admin Interface → Testing
4. Use TypeScript - define types for all data
5. Use daisyUI components for consistency
6. Each component should be focused and testable
7. Firebase services should handle all Firestore calls
8. Composables should handle state logic
9. Add error handling everywhere Firebase is used
10. Test on mobile device or use browser dev tools

---

## Questions for Clarification

If unclear about any requirement, refer to the main documents or ask for clarification before proceeding.

**Main reference document:** `COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md`

---

**You are ready to pass these requirements to an AI agent. Start with 00_START_HERE.md and read the linked documents in order.**
