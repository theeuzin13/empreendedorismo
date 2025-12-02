import api from "./api";

export async function fetchEmployees() {
  const response = await api.get("/users/employees");
  return response.data;
}