import type { Product } from "@/types/product.type";

interface ProductCardProps {
    product: Product
}

export function ProductCard({product}: ProductCardProps) {
    return (
        <div>
            <img/>
            
            <p>{product.title}</p>
            <p>{product.price}</p>
        </div>
    )
}