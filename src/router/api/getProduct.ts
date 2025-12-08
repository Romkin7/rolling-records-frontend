import type { Product } from '@/@types/product'

export interface ProductResponse {
  product: Product
}

export async function getProduct(id: string): Promise<ProductResponse> {
  const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/products/${id}`)
  if (!response.ok) {
    throw new Error(`Error fetching products: ${response.statusText}`)
  }
  const product = await response.json()
  return product
}
