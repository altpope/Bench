import 'dotenv/config'
import { initializeApp } from 'firebase/app'
import { doc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore'

import { seedCategories, seedProducts } from '../src/firebase/seed-data'

const requiredVariables = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_APP_ID',
] as const

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(`Missing ${variable}. Copy .env.example to .env and add Firebase values.`)
  }
}

const app = initializeApp({
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
})
const db = getFirestore(app)

async function seed() {
  for (const category of seedCategories) {
    await setDoc(
      doc(db, 'categories', category.id),
      {
        name: category.name,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )
  }

  for (const product of seedProducts) {
    await setDoc(
      doc(db, 'products', product.id),
      {
        name: product.name,
        description: product.description,
        categoryId: product.categoryId,
        imageUrl: product.imageUrl,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )
  }

  console.log(`Seeded ${seedCategories.length} categories and ${seedProducts.length} products.`)
}

seed().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
