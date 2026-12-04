# 🍽️ Restaurant Website - Vue 3 + Firebase

A modern, fully-featured restaurant menu website with admin dashboard built with Vue 3, TypeScript, Firebase, and Tailwind CSS.

## ✨ Features

### 👥 Customer Menu Page
- 🔍 Real-time product search by name and description
- 🏷️ Category filtering with "All" option
- 🖼️ Beautiful product cards with images
- 💰 Price display and availability status
- 📱 Product details modal on click
- ⚠️ Error handling with retry functionality
- ⏳ Loading spinner during data fetch
- 📱 Fully responsive design (mobile, tablet, desktop)

### 👨‍💼 Admin Dashboard
- **Categories Management**
  - Create, read, update, delete categories
  - Duplicate name prevention
  - View all categories in organized table

- **Products Management**
  - Create, read, update, delete products
  - Full form validation
  - Category selection from Firestore
  - Price and availability management
  - View all products in organized table

- **Features**
  - Delete confirmation dialogs
  - Form validation and error messages
  - Success notifications
  - Responsive table layouts

### 🔧 Technical
- ✅ Firebase Firestore integration
- ✅ Environment variables configuration (no hardcoded secrets)
- ✅ TypeScript strict mode
- ✅ Vue 3 Composition API
- ✅ Tailwind CSS v3 + daisyUI styling
- ✅ Production-ready build
- ✅ Responsive design

## 🚀 Quick Start

### 1. Configure Firebase (5 min)
1. Create Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Copy Firebase credentials
4. Paste into `.env.local`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_DATABASE_URL=https://your_project_id.firebaseio.com
```

### 2. Create Firestore Collections
Create two collections in Firebase Console:
- `categories` (fields: name, description, createdAt, updatedAt)
- `products` (fields: name, description, price, categoryId, imageUrl, availability, createdAt, updatedAt)

### 3. Run Development Server
```bash
npm install
npm run dev
```

App opens at `http://localhost:5173`

### 4. Create Your First Product
1. Click **Admin** button
2. Create a category (e.g., "Appetizers")
3. Create a product and assign to category
4. Click **Menu** to see products

## 📚 Documentation

- **[QUICK_START.md](./QUICK_START.md)** - 5-minute setup guide
- **[IMPLEMENTATION_COMPLETE.md](./IMPLEMENTATION_COMPLETE.md)** - Complete documentation (20 pages)

## 🏗️ Project Structure

```
src/
├── config/firebase.ts              # Firebase initialization
├── types/index.ts                  # TypeScript interfaces
├── services/                        # Business logic
│   ├── productService.ts
│   └── categoryService.ts
├── composables/                     # State management
│   └── useMenuState.ts
├── pages/                           # Page components
│   ├── MenuPage.vue                # Customer menu
│   └── AdminPage.vue               # Admin dashboard
├── components/                      # Reusable components
│   ├── SearchBar.vue
│   ├── CategoryFilter.vue
│   ├── ProductCard.vue
│   ├── ProductModal.vue
│   ├── LoadingSpinner.vue
│   ├── ErrorMessage.vue
│   └── admin/                       # Admin components
│       ├── CategoryForm.vue
│       ├── CategoryList.vue
│       ├── ProductForm.vue
│       └── ProductList.vue
├── App.vue                          # Main app with navigation
├── main.ts                          # Entry point
└── main.css                         # Tailwind CSS
```

## 🛠️ Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Production build
npm run type-check  # Check TypeScript
npm run preview     # Preview production build
npm run format      # Format code with Prettier
```

## 📦 Dependencies

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Firebase** - Backend and database
- **Tailwind CSS** - Utility-first CSS
- **daisyUI** - Component library
- **Vite** - Build tool

## 🔐 Security

- ✅ Firebase credentials loaded from environment variables
- ✅ No hardcoded secrets in source code
- ✅ All inputs validated before submission
- ✅ Proper error handling throughout
- ⚠️ **Note**: Admin dashboard currently has no authentication. Add Firebase Auth before production deployment.

## 📱 Browser Support

- Chrome/Edge/Brave (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 🎓 Key Technologies

- **Vue 3 Composition API** - Modern, flexible reactive framework
- **TypeScript** - Catch errors at compile time
- **Firebase Firestore** - Real-time, serverless database
- **Tailwind CSS** - Rapid UI development
- **daisyUI** - Pre-built components and themes

## 📖 Learn More

- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [daisyUI Documentation](https://daisyui.com/)

## ✅ Next Steps

1. **Configure Firebase** - Add credentials to `.env.local`
2. **Start Dev Server** - `npm run dev`
3. **Create Categories** - Use Admin dashboard
4. **Create Products** - Add your menu items
5. **Go Live** - Deploy to Firebase Hosting

## 🎉 Ready to Go!

You have a fully functional restaurant website with real Firebase backend. Configure your credentials and start managing your menu!

---

**Status**: ✅ Production-Ready | **TypeScript**: ✅ Passing | **Build**: ✅ Successful

