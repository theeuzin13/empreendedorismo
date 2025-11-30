import { Employee, Product, Sale, User } from '../types';
const STORAGE_KEYS = {
  EMPLOYEES: 'snackshop_employees',
  PRODUCTS: 'snackshop_products',
  SALES: 'snackshop_sales',
  CURRENT_USER: 'snackshop_current_user',
  ADMIN: 'snackshop_admin'
};
// Initialize default data
const defaultEmployees: Employee[] = [{
  id: '1',
  name: 'Maria Silva',
  color: '#3b82f6',
  password: '1234'
}, {
  id: '2',
  name: 'João Santos',
  color: '#10b981',
  password: '1234'
}, {
  id: '3',
  name: 'Ana Costa',
  color: '#f59e0b',
  password: '1234'
}, {
  id: '4',
  name: 'Pedro Lima',
  color: '#8b5cf6',
  password: '1234'
}];
const defaultAdmin = {
  username: 'admin',
  password: 'admin123'
};
const defaultProducts: Product[] = [{
  id: '1',
  name: 'Salgado',
  price: 5.0,
  category: 'Salgados'
}, {
  id: '2',
  name: 'Coxinha',
  price: 5.5,
  category: 'Salgados'
}, {
  id: '3',
  name: 'Pastel',
  price: 6.0,
  category: 'Salgados'
}, {
  id: '4',
  name: 'Refrigerante',
  price: 4.0,
  category: 'Bebidas'
}, {
  id: '5',
  name: 'Suco Natural',
  price: 5.0,
  category: 'Bebidas'
}, {
  id: '6',
  name: 'Água',
  price: 2.5,
  category: 'Bebidas'
}, {
  id: '7',
  name: 'Café',
  price: 3.0,
  category: 'Bebidas'
}, {
  id: '8',
  name: 'Bolo',
  price: 4.5,
  category: 'Doces'
}, {
  id: '9',
  name: 'Brigadeiro',
  price: 2.0,
  category: 'Doces'
}, {
  id: '10',
  name: 'Sanduíche',
  price: 8.0,
  category: 'Lanches'
}];
export const storage = {
  // Admin methods
  getAdmin: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(defaultAdmin));
      return defaultAdmin;
    }
    return JSON.parse(stored);
  },
  verifyAdmin: (username: string, password: string): boolean => {
    const admin = storage.getAdmin();
    return admin.username === username && admin.password === password;
  },
  // Employee methods
  getEmployees: (): Employee[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.EMPLOYEES);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(defaultEmployees));
      return defaultEmployees;
    }
    return JSON.parse(stored);
  },
  addEmployee: (employee: Employee): void => {
    const employees = storage.getEmployees();
    employees.push(employee);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
  },
  updateEmployee: (employee: Employee): void => {
    const employees = storage.getEmployees();
    const index = employees.findIndex(e => e.id === employee.id);
    if (index !== -1) {
      employees[index] = employee;
      localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(employees));
    }
  },
  deleteEmployee: (id: string): void => {
    const employees = storage.getEmployees();
    const filtered = employees.filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEYS.EMPLOYEES, JSON.stringify(filtered));
  },
  verifyEmployee: (id: string, password: string): Employee | null => {
    const employees = storage.getEmployees();
    const employee = employees.find(e => e.id === id && e.password === password);
    return employee || null;
  },
  // Product methods
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
      return defaultProducts;
    }
    return JSON.parse(stored);
  },
  addProduct: (product: Product): void => {
    const products = storage.getProducts();
    products.push(product);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  },
  updateProduct: (product: Product): void => {
    const products = storage.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      products[index] = product;
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }
  },
  deleteProduct: (id: string): void => {
    const products = storage.getProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
  },
  // Sales methods
  getSales: (): Sale[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.SALES);
    return stored ? JSON.parse(stored) : [];
  },
  addSale: (sale: Sale): void => {
    const sales = storage.getSales();
    sales.push(sale);
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
  },
  updateSale: (sale: Sale): void => {
    const sales = storage.getSales();
    const index = sales.findIndex(s => s.id === sale.id);
    if (index !== -1) {
      sales[index] = sale;
      localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
    }
  },
  deleteSale: (id: string): void => {
    const sales = storage.getSales();
    const filtered = sales.filter(s => s.id !== id);
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(filtered));
  },
  // User session methods
  getCurrentUser: (): User | null => {
    const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return stored ? JSON.parse(stored) : null;
  },
  setCurrentUser: (user: User | null): void => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },
  clearSales: (): void => {
    localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify([]));
  }
};