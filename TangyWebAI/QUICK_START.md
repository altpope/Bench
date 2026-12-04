# 🚀 Quick Start Guide

## 1️⃣ Firebase Setup (5 minutes)

### Create Firebase Project
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click "Create a project" (or use an existing project)
3. Enable Firestore Database (Location: us-central1)
4. Enable Authentication (Optional for now, required later for security)

### Get Your Firebase Config
1. Go to Project Settings (⚙️ icon)
2. Under "Your apps" section, click the Web app icon (< / >)
3. Copy the Firebase config object
4. In your project, open `.env.local`
5. Paste your credentials:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_DATABASE_URL=https://your_project_id.firebaseio.com
```

## 2️⃣ Create Database Collections (2 minutes)

### In Firestore Console:
1. Click "Create collection"
2. Name it: `categories`
3. Add a document (optional for now - you'll create via admin dashboard)
4. Repeat for `products` collection

**Note**: You don't need to add any sample data yet. The admin dashboard will create everything.

## 3️⃣ Run the Application (1 minute)

```bash
# Start development server
npm run dev

# Output: 
# ➜  Local:   http://localhost:5173/
```

Open `http://localhost:5173` in your browser

## 4️⃣ Create Your First Product (5 minutes)

1. Click the **Admin** button in the top navigation
2. Under **Categories** tab:
   - Enter category name: "Appetizers"
   - Click "Create Category"
3. Create more categories:
   - "Main Courses"
   - "Desserts"
   - "Drinks"
4. Under **Products** tab:
   - Fill in product details:
     - **Name**: "Caesar Salad"
     - **Description**: "Fresh romaine lettuce with Caesar dressing"
     - **Price**: "12.99"
     - **Category**: "Appetizers" (from dropdown)
     - **Image URL**: Leave empty or paste: `https://via.placeholder.com/300x200?text=Caesar+Salad`
     - **Available**: Check the checkbox
   - Click "Create Product"

## 5️⃣ View Your Menu (1 minute)

1. Click the **Menu** button to go to customer view
2. You should see your product displayed
3. Try the search box - type "salad" and it filters
4. Try the category filter
5. Click the product card to see the detailed modal

## ✅ That's It!

Your restaurant website is now live with real Firebase data!

---

## 📱 Testing Checklist

### Menu Page
- [ ] Products load from Firebase
- [ ] Search works (try typing in search box)
- [ ] Category filter works
- [ ] "All Categories" shows all products
- [ ] Click product opens modal
- [ ] Product modal shows all details
- [ ] Close button works

### Admin Dashboard
- [ ] Categories tab shows your categories
- [ ] Edit a category name
- [ ] Delete a category
- [ ] Products tab shows your products
- [ ] Edit a product
- [ ] Delete a product
- [ ] Try creating with missing fields (should error)

---

## 🎨 Customize Your Site

### Change Colors/Theme
Edit `src/main.css` - change Tailwind colors or Tailwind theme config

### Add Branding
Edit `src/App.vue` - change "🍽️ Restaurant Menu" text and app name

### Change Product Fields
Edit `src/components/admin/ProductForm.vue` and `src/services/productService.ts`

---

## 🚀 Production Deployment

### Build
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

---

## 🔗 Important Files

| File | Purpose |
|------|---------|
| `.env.local` | Your Firebase credentials (NEVER commit!) |
| `src/pages/MenuPage.vue` | Customer view |
| `src/pages/AdminPage.vue` | Admin dashboard |
| `src/services/productService.ts` | Product operations |
| `src/services/categoryService.ts` | Category operations |

---

## ❓ Common Issues

**Products not loading?**
- Check `.env.local` has your Firebase credentials
- Check Firestore collections are created
- Check browser console for errors (F12)

**Can't create products?**
- Select a category from dropdown first
- Make sure price is a valid number
- Check all required fields are filled

**Styling looks wrong?**
- Check `tailwind.config.js` exists
- Clear browser cache (Cmd+Shift+R)
- Check `src/main.css` is imported

---

## 📚 Next Steps

1. **Add Authentication** - Protect admin dashboard with login
2. **Add Image Upload** - Upload images instead of using URLs
3. **Add Orders** - Create order/checkout functionality
4. **Add Analytics** - Track popular items
5. **Go Live** - Deploy to Firebase Hosting

---

**Need help? Check `IMPLEMENTATION_COMPLETE.md` for detailed documentation!**
