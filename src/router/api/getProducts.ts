import type { Product } from '@/@types/product'

export interface ProductsResponse {
  products: Product[]
}

export async function getProducts(): Promise<ProductsResponse> {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/products`)
  if (!response.ok) {
    throw new Error(`Error fetching products: ${response.statusText}`)
  }
  const products = await response.json()
  return products
}
