import { Sale } from "../types";
import api from "./api";

export async function fetchSales(): Promise<Sale[]> {
  const res = await api.get("/sales");
  return res.data;
}

export async function createSale(sale: Omit<Sale, "id" | "timestamp">) {
  const res = await api.post("/sales", sale);
  return res.data;
}

export async function updateSale(id: string, update: Partial<Sale>) {
  const res = await api.patch(`/sales/${id}`, update);
  return res.data;
}
