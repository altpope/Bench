export interface Product {
  id: string
  name: string
  description: string
  price: number
  categoryId: string
  imageUrl: string
  availability: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  description: string
  createdAt: Date
  updatedAt: Date
}

export interface FormErrors {
  [key: string]: string
}
