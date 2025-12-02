
import { Product } from "../types";
import api from "./api";

export async function fetchProducts(): Promise<Product[]> {
  const res = await api.get("/products");
  return res.data;
}

export async function createProduct(product: Omit<Product, "id">) {
  const res = await api.post("/products", product);
  return res.data;
}

export async function updateProduct(id: string, product: Partial<Product>) {
  const res = await api.patch(`/products/${id}`, product);
  return res.data;
}

export async function deleteProduct(id: string) {
  return api.delete(`/products/${id}`);
}
