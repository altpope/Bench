import 'dotenv/config'
import { applicationDefault, initializeApp } from 'firebase-admin/app'
import { FieldValue, getFirestore } from 'firebase-admin/firestore'

import { seedCategories, seedProducts } from '../src/firebase/seed-data'

const projectId = process.env.VITE_FIREBASE_PROJECT_ID
if (!projectId) {
  throw new Error('Missing VITE_FIREBASE_PROJECT_ID. Copy .env.example to .env and set the project ID.')
}

const app = initializeApp({ credential: applicationDefault(), projectId })
const db = getFirestore(app)

async function seed() {
  for (const category of seedCategories) {
    await setDoc(
      doc(db, 'categories', category.id),
      {
        name: category.name,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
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
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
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
