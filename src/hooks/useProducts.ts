import { useState, useEffect } from "react";
import type { Product } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(
      "https://ip-194-99-21-145-139178.vps.hosted-by-mvps.net/api/v1/products",
    )
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { products, loading, error };
}
