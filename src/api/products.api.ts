import type { Product } from "@/types/product.type"
import { apiClient } from "./client/client.service"

export const productsApi = {
    getById(id: number) {
        return apiClient.get<Product>(`/products/${id}`)
    }
}