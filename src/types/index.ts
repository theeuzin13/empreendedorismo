export interface Employee {
  id: string;
  username: string;
  color: string;
  password?: string;
}
export interface User {
  id: string;
  name: string;
  role: 'admin' | 'employee';
  employeeId?: string;
}
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}
export interface Sale {
  id: string;
  productId: string;
  productName: string;
  price: number;
  employeeId: string;
  employeeName: string;
  timestamp: number;
  quantity: number;
}