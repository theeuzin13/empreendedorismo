import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Login } from './pages/Login';
import { Sales } from './pages/Sales';
import { History } from './pages/History';
import { AdminDashboard } from './pages/AdminDashboard';
import { ManageEmployees } from './pages/ManageEmployees';
import { ManageProducts } from './pages/ManageProducts';
export function App() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/history" element={<History />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/employees" element={<ManageEmployees />} />
        <Route path="/admin/products" element={<ManageProducts />} />
      </Routes>
    </BrowserRouter>;
}