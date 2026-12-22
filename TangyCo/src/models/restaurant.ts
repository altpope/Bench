export interface Category {
  id: string
  name: string
}

export interface Product {
  id: string
  name: string
  description: string
  categoryId: string
  imageUrl: string
}

export interface CategoryInput {
  name: string
}

export interface ProductInput {
  name: string
  description: string
  categoryId: string
  imageUrl: string
}
