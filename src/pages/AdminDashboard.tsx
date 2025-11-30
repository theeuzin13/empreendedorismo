import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../utils/storage';
import { LogOutIcon, UsersIcon, PackageIcon, HistoryIcon, TrendingUpIcon, DollarSignIcon } from 'lucide-react';
export function AdminDashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());
  const [stats, setStats] = useState({
    totalSales: 0,
    totalRevenue: 0,
    employeeCount: 0,
    productCount: 0
  });
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'admin') {
      navigate('/');
      return;
    }
    loadStats();
  }, [currentUser, navigate]);
  const loadStats = () => {
    const sales = storage.getSales();
    const today = new Date().setHours(0, 0, 0, 0);
    const todaySales = sales.filter(sale => {
      const saleDate = new Date(sale.timestamp).setHours(0, 0, 0, 0);
      return saleDate === today;
    });
    setStats({
      totalSales: todaySales.length,
      totalRevenue: todaySales.reduce((sum, sale) => sum + sale.price * sale.quantity, 0),
      employeeCount: storage.getEmployees().length,
      productCount: storage.getProducts().length
    });
  };
  const handleLogout = () => {
    storage.setCurrentUser(null);
    navigate('/');
  };
  if (!currentUser) return null;
  return <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Painel Administrativo
              </h1>
              <p className="text-sm text-gray-600">Água na Boca IF</p>
            </div>
            <button onClick={handleLogout} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100">
              <LogOutIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSignIcon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Receita Hoje</p>
                <p className="text-2xl font-bold text-gray-800">
                  R$ {stats.totalRevenue.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUpIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Vendas Hoje</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.totalSales}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <UsersIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Funcionários</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.employeeCount}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-100 rounded-lg">
                <PackageIcon className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Produtos</p>
                <p className="text-2xl font-bold text-gray-800">
                  {stats.productCount}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => navigate('/admin/employees')} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
            <UsersIcon className="w-12 h-12 text-purple-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Gerenciar Funcionários
            </h3>
            <p className="text-gray-600 text-sm">
              Adicionar, editar ou remover funcionários
            </p>
          </button>
          <button onClick={() => navigate('/admin/products')} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
            <PackageIcon className="w-12 h-12 text-orange-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Gerenciar Produtos
            </h3>
            <p className="text-gray-600 text-sm">
              Adicionar, editar ou remover produtos
            </p>
          </button>
          <button onClick={() => navigate('/history')} className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
            <HistoryIcon className="w-12 h-12 text-blue-600 mb-4 mx-auto" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Relatórios
            </h3>
            <p className="text-gray-600 text-sm">
              Ver relatórios e histórico de vendas
            </p>
          </button>
        </div>
      </div>
    </div>;
}