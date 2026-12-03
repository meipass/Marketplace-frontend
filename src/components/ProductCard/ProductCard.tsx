import styles from "./ProductCard.module.css";

import type { Product } from "@/types/product.type";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className={styles.container}>
      <img className={styles.image} src={product.image} />

      <p className={styles.title}>{product.title}</p>
      <p className={styles.price}>{product.price}</p>
    </div>
  );
}
