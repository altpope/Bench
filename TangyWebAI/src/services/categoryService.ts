import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore'
import { db } from '@/config/firebase'
import type { Category } from '@/types'

const categoriesCollection = collection(db, 'categories')

export async function getCategories(): Promise<Category[]> {
  try {
    const querySnapshot = await getDocs(categoriesCollection)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    } as Category))
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

export async function getCategoryById(id: string): Promise<Category | null> {
  try {
    const docRef = doc(db, 'categories', id)
    const docSnap = await getDoc(docRef)
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate() || new Date(),
        updatedAt: docSnap.data().updatedAt?.toDate() || new Date(),
      } as Category
    }
    return null
  } catch (error) {
    console.error('Error fetching category:', error)
    throw error
  }
}

export async function createCategory(
  categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  try {
    // Check for duplicate name
    const q = query(categoriesCollection, where('name', '==', categoryData.name))
    const querySnapshot = await getDocs(q)
    if (!querySnapshot.empty) {
      throw new Error('Category with this name already exists')
    }

    const docRef = await addDoc(categoriesCollection, {
      ...categoryData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating category:', error)
    throw error
  }
}

export async function updateCategory(
  id: string,
  categoryData: Partial<Omit<Category, 'id' | 'createdAt'>>
): Promise<void> {
  try {
    // Check if name is being updated and if it's a duplicate
    if (categoryData.name) {
      const q = query(categoriesCollection, where('name', '==', categoryData.name))
      const querySnapshot = await getDocs(q)
      const firstDoc = querySnapshot.docs[0]
      if (!querySnapshot.empty && firstDoc && firstDoc.id !== id) {
        throw new Error('Category with this name already exists')
      }
    }

    const docRef = doc(db, 'categories', id)
    await updateDoc(docRef, {
      ...categoryData,
      updatedAt: Timestamp.now(),
    })
  } catch (error) {
    console.error('Error updating category:', error)
    throw error
  }
}

export async function deleteCategory(id: string): Promise<void> {
  try {
    const docRef = doc(db, 'categories', id)
    await deleteDoc(docRef)
  } catch (error) {
    console.error('Error deleting category:', error)
    throw error
  }
}
