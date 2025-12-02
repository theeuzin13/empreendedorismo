import api from "./api";

export async function fetchEmployees() {
  const response = await api.get("/users/employees");
  return response.data;
}

export async function registerEmployee(username: string, password: any, color: string = '#3b82f6') {
  const response = await api.post("/users", {
    username,
    password,
    role: "employee",
    color
  });
  return response.data;
}

export async function updateEmployee(id: string, data: Partial<{ username: string; password: any; color: string; }>) {
  console.log('Updating employee with ID:', id, 'with data:', data);
  const response = await api.put(`/users/${id}`, data);
  return response.data;
}

export async function deleteEmployee(id: string) {
  const response = await api.delete(`/users/${id}`);
  return response.data;
}