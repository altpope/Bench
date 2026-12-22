import {
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  setDoc,
  where,
  type DocumentData,
} from 'firebase/firestore'

import type {
  Category,
  CategoryInput,
  Product,
  ProductInput,
} from '../models/restaurant'
import { getFirebaseApp } from './config'

export const COLLECTIONS = {
  categories: 'categories',
  products: 'products',
} as const

let db: ReturnType<typeof getFirestore> | undefined

function getFirestoreDb() {
  if (!db) {
    db = getFirestore(getFirebaseApp())
    const emulatorHost = import.meta.env.VITE_FIRESTORE_EMULATOR_HOST?.trim()
    if (emulatorHost) {
      const separator = emulatorHost.lastIndexOf(':')
      if (separator <= 0) {
        throw new Error('VITE_FIRESTORE_EMULATOR_HOST must use the host:port format.')
      }
      const host = emulatorHost.slice(0, separator)
      const port = Number(emulatorHost.slice(separator + 1))
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('VITE_FIRESTORE_EMULATOR_HOST must include a valid port.')
      }
      connectFirestoreEmulator(db, host, port)
    }
  }
  return db
}

function requireText(value: string, fieldName: string): string {
  const trimmed = value.trim()
  if (!trimmed) throw new Error(`${fieldName} is required.`)
  return trimmed
}

function requireImageUrl(value: string): string {
  const trimmed = requireText(value, 'Image URL')
  try {
    const url = new URL(trimmed)
    if (url.protocol !== 'http:' && url.protocol !== 'https:')
      throw new Error('Image URL must use HTTP or HTTPS.')
  } catch {
    throw new Error('Image URL must be a valid HTTP or HTTPS URL.')
  }
  return trimmed
}

export function validateCategoryInput(input: CategoryInput): CategoryInput {
  return { name: requireText(input.name, 'Category name') }
}

export function validateProductInput(input: ProductInput): ProductInput {
  return {
    name: requireText(input.name, 'Product name'),
    description: requireText(input.description, 'Description'),
    categoryId: requireText(input.categoryId, 'Category'),
    imageUrl: requireImageUrl(input.imageUrl),
  }
}

async function requireExistingCategory(categoryId: string): Promise<void> {
  const category = await getDoc(doc(getFirestoreDb(), COLLECTIONS.categories, categoryId))
  if (!category.exists()) throw new Error('Choose an existing category.')
}

function mapCategory(id: string, data: DocumentData): Category {
  return { id, name: String(data.name ?? '') }
}

function mapProduct(id: string, data: DocumentData): Product {
  return {
    id,
    name: String(data.name ?? ''),
    description: String(data.description ?? ''),
    categoryId: String(data.categoryId ?? ''),
    imageUrl: String(data.imageUrl ?? ''),
  }
}

export async function getCategories(): Promise<Category[]> {
  const snapshot = await getDocs(collection(getFirestoreDb(), COLLECTIONS.categories))
  return snapshot.docs
    .map((item) => mapCategory(item.id, item.data()))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function getProducts(): Promise<Product[]> {
  const snapshot = await getDocs(collection(getFirestoreDb(), COLLECTIONS.products))
  return snapshot.docs
    .map((item) => mapProduct(item.id, item.data()))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function createCategory(input: CategoryInput): Promise<Category> {
  const db = getFirestoreDb()
  const data = validateCategoryInput(input)
  const normalizedName = data.name.toLocaleLowerCase()
  const existing = await getDocs(collection(db, COLLECTIONS.categories))
  if (
    existing.docs.some(
      (item) => String(item.data().name ?? '').trim().toLocaleLowerCase() === normalizedName,
    )
  ) {
    throw new Error('A category with this name already exists.')
  }

  const categoryDoc = doc(collection(db, COLLECTIONS.categories))
  await setDoc(categoryDoc, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return { id: categoryDoc.id, ...data }
}

export async function updateCategory(id: string, input: CategoryInput): Promise<Category> {
  const db = getFirestoreDb()
  const data = validateCategoryInput(input)
  const normalizedName = data.name.toLocaleLowerCase()
  const existing = await getDocs(collection(db, COLLECTIONS.categories))
  if (
    existing.docs.some(
      (item) =>
        item.id !== id &&
        String(item.data().name ?? '').trim().toLocaleLowerCase() === normalizedName,
    )
  ) {
    throw new Error('A category with this name already exists.')
  }

  await setDoc(
    doc(db, COLLECTIONS.categories, id),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true },
  )
  return { id, ...data }
}

export async function deleteCategory(id: string): Promise<void> {
  const db = getFirestoreDb()
  const referenced = await getDocs(
    query(collection(db, COLLECTIONS.products), where('categoryId', '==', id)),
  )
  if (!referenced.empty) {
    throw new Error('This category cannot be deleted because products are using it.')
  }
  await deleteDoc(doc(db, COLLECTIONS.categories, id))
}

export async function createProduct(input: ProductInput): Promise<Product> {
  const db = getFirestoreDb()
  const data = validateProductInput(input)
  await requireExistingCategory(data.categoryId)
  const productDoc = doc(collection(db, COLLECTIONS.products))
  await setDoc(productDoc, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return { id: productDoc.id, ...data }
}

export async function updateProduct(id: string, input: ProductInput): Promise<Product> {
  const db = getFirestoreDb()
  const data = validateProductInput(input)
  await requireExistingCategory(data.categoryId)
  await setDoc(
    doc(db, COLLECTIONS.products, id),
    { ...data, updatedAt: serverTimestamp() },
    { merge: true },
  )
  return { id, ...data }
}

export async function deleteProduct(id: string): Promise<void> {
  await deleteDoc(doc(getFirestoreDb(), COLLECTIONS.products, id))
}
