# Complete Requirements for Restaurant Website - AI Agent Briefing

**All documents ready. Pass this entire Prompts folder to the AI agent.**

---

## 📋 Document Index (Read in This Order)

### 1. **QUICK_EXECUTION_GUIDE.md** ⭐ START HERE
   - Quick overview of what to build
   - Step-by-step checklist
   - Expected timeline: 2-3 hours
   - Best for quick context

### 2. **00_START_HERE.md** (Detailed Overview)
   - Complete requirements summary
   - Important constraints
   - File structure
   - Acceptance criteria
   - Best for understanding full scope

### 3. **COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md** (MAIN - Parts 1 & 2)
   - **Part 1: Setup & Configuration** (Firebase, Tailwind, TypeScript, Services)
   - **Part 2: Customer Menu Page** (All components with code examples)
   - Includes complete code for:
     - Firebase configuration
     - Product and category services
     - Menu state composable
     - All menu page components
   - **This is the main reference document**

### 4. **ADMIN_INTERFACE_REQUIREMENTS.md** (Part 3)
   - Admin page structure
   - Category management (CRUD)
   - Product management (CRUD)
   - Form validation
   - Confirmation dialogs
   - Admin component requirements

### 5. **IMPLEMENTATION_GUIDE.md** (Optional - Quick Reference)
   - Task breakdown
   - Acceptance criteria
   - Implementation order

### 6. **REQUIREMENTS.md** (Optional - Business Requirements)
   - Complete business requirements
   - Feature descriptions
   - Nice-to-have features
   - For reference only

---

## 🚀 TL;DR - What to Build

**A restaurant menu website with:**

1. **Customer Menu Page**
   - Display products from Firebase
   - Search by name/description (real-time)
   - Filter by category (with "All" option)
   - Click product to see details modal
   - Loading spinner + error handling

2. **Admin Dashboard**
   - Tab 1: Manage Categories (Create, Read, Update, Delete)
   - Tab 2: Manage Products (Create, Read, Update, Delete)
   - Forms with validation
   - Confirmation dialogs for delete
   - Category dropdown in product form loads from Firestore

3. **Tech Stack**
   - Vue 3 + TypeScript
   - Firebase Firestore (database)
   - Tailwind CSS + daisyUI (styling)
   - Vite (build tool)

---

## 🎯 Critical Requirements

✅ **Environment Variables**
- All Firebase credentials in `.env.local`
- NO hardcoded secrets in source code
- Use `import.meta.env.VITE_*` to access

✅ **Firebase Collections**
- `categories` - name, description, timestamps
- `products` - name, description, price, categoryId, imageUrl, availability, timestamps

✅ **Styling**
- Tailwind CSS for all utility classes
- daisyUI for pre-built components
- Responsive: 1 col (mobile) → 2 cols (tablet) → 3 cols (desktop)

✅ **State Management**
- Use Vue Composition API (composables)
- No external state library needed

---

## 📁 Expected File Structure After Completion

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

## ✅ Acceptance Criteria

**Menu Page Complete When:**
- ✅ Products load from Firestore
- ✅ Search filters by name + description in real-time
- ✅ Category dropdown with "All" option filters correctly
- ✅ Click product opens modal with full details
- ✅ Loading spinner shows during data fetch
- ✅ Error message shows with retry button on failure
- ✅ No hardcoded Firebase credentials
- ✅ Responsive on mobile/tablet/desktop

**Admin Page Complete When:**
- ✅ Two tabs: Categories and Products
- ✅ Create categories with unique names
- ✅ Create products (all fields required, category from Firestore dropdown)
- ✅ Read/list categories and products
- ✅ Update categories and products (forms pre-filled)
- ✅ Delete with confirmation dialogs
- ✅ Form validation and error messages
- ✅ Success messages after operations
- ✅ Responsive design

---

## 🛠 Setup Commands

```bash
# Install Firebase
npm install firebase

# Install Tailwind + daisyUI
npm install -D tailwindcss postcss autoprefixer daisyui

# Initialize Tailwind
npx tailwindcss init -p

# Dev server
npm run dev

# Build
npm run build
```

---

## 📌 Important Notes for AI Agent

1. **Read QUICK_EXECUTION_GUIDE.md first** - gives you the overview
2. **Then read COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md** - main reference with code examples
3. **Then read ADMIN_INTERFACE_REQUIREMENTS.md** - for admin features
4. Build in order: Setup → Menu Page → Admin → Testing
5. Each component must be testable and work independently
6. Use TypeScript - define types for all data
7. Use daisyUI components for consistency
8. Add error handling everywhere Firebase is used
9. No console errors should remain
10. Test responsive design on mobile

---

## ⏱ Timeline

- **Setup:** 30 minutes
- **Menu Page:** 45 minutes
- **Admin Interface:** 60 minutes
- **Testing & Polish:** 30 minutes
- **Total:** 2-3 hours

---

## 🎓 Key Concepts Used

- Vue 3 Composition API (composables)
- TypeScript interfaces and types
- Firebase Firestore real-time updates
- Tailwind CSS utility-first design
- daisyUI component library
- Component-based architecture

---

## 🚨 Common Pitfalls to Avoid

❌ **Don't** hardcode Firebase credentials
❌ **Don't** use mock data instead of Firestore
❌ **Don't** forget loading states
❌ **Don't** forget error handling
❌ **Don't** forget form validation
❌ **Don't** forget mobile responsiveness
❌ **Don't** leave console errors
❌ **Don't** forget to unsubscribe from Firebase listeners

---

## 💡 Tips

✅ **Do** use TypeScript for all data
✅ **Do** create separate components for each UI section
✅ **Do** use composables for state logic
✅ **Do** use services for Firebase calls
✅ **Do** test each component as you build it
✅ **Do** use daisyUI's pre-built components
✅ **Do** add comments for complex logic
✅ **Do** follow the file structure provided

---

## 📞 Questions?

If anything is unclear:
1. Read the referenced document first
2. Check the code examples in COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md
3. Review the acceptance criteria
4. Ask for clarification before proceeding

---

## 🎬 Ready to Start?

1. **For quick overview:** Read `QUICK_EXECUTION_GUIDE.md`
2. **For detailed setup:** Read `COMPLETE_REQUIREMENTS_FOR_AI_AGENT.md`
3. **For admin features:** Read `ADMIN_INTERFACE_REQUIREMENTS.md`
4. **For business context:** Read `00_START_HERE.md`

**All files are in the same folder. Good luck!**
