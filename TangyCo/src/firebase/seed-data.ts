import type { CategoryInput, ProductInput } from '../models/restaurant'

export const seedCategories: Array<CategoryInput & { id: string }> = [
  { id: 'entree', name: 'Entree' },
  { id: 'appetizer', name: 'Appetizer' },
  { id: 'dessert', name: 'Dessert' },
]

export const seedProducts: Array<ProductInput & { id: string }> = [
  {
    id: 'caprese',
    name: 'Caprese',
    description: 'Fresh tomatoes, mozzarella, basil, olive oil, and balsamic.',
    categoryId: 'appetizer',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Caprese.png',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    description: 'Toasted bread topped with seasoned tomatoes and fresh herbs.',
    categoryId: 'appetizer',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Bruschetta.png',
  },
  {
    id: 'cacio-e-pepe',
    name: 'Cacio e Pepe',
    description: 'Classic Roman pasta with Pecorino Romano and cracked black pepper.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Cacio_e_Pepe.png',
  },
  {
    id: 'cannoli',
    name: 'Cannoli',
    description: 'Crisp pastry shells filled with sweet ricotta and chocolate.',
    categoryId: 'dessert',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Cannoli.png',
  },
  {
    id: 'focaccia',
    name: 'Focaccia',
    description: 'Soft oven-baked Italian bread with olive oil and herbs.',
    categoryId: 'appetizer',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Focaccia.png',
  },
  {
    id: 'margherita-pizza',
    name: 'Margherita Pizza',
    description: 'Tomato sauce, mozzarella, basil, and extra virgin olive oil.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Margherita_Pizza.png',
  },
  {
    id: 'panna-cotta',
    name: 'Panna Cotta',
    description: 'Silky vanilla cream pudding finished with a fruit topping.',
    categoryId: 'dessert',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Panna_Cotta.png',
  },
  {
    id: 'pasta-al-pomodoro',
    name: 'Pasta al Pomodoro',
    description: 'Pasta served with a bright tomato, basil, and garlic sauce.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pasta_al_Pomodoro.png',
  },
  {
    id: 'pesto-genovese',
    name: 'Pesto Genovese',
    description: 'Pasta coated in basil pesto with Parmesan and pine nuts.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pesto_Genovese.png',
  },
  {
    id: 'pesto-pizza',
    name: 'Pesto Pizza',
    description: 'Pizza topped with basil pesto, mozzarella, and herbs.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pesto_Pizza.png',
  },
  {
    id: 'ravioli-di-spinaci',
    name: 'Ravioli di Spinaci',
    description: 'Spinach-filled ravioli served in a delicate Italian sauce.',
    categoryId: 'entree',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Ravioli_di_Spinaci.png',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    description: 'Espresso-soaked layers of mascarpone cream and cocoa.',
    categoryId: 'dessert',
    imageUrl: 'https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Tiramisu.png',
  },
]
