import {
  ArrowLeftIcon,
  DollarSignIcon,
  TrendingUpIcon,
  UsersIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchSales } from '../services/sales.service';
import { Sale } from '../types';

export function History() {
  const navigate = useNavigate();

  const [sales, setSales] = useState<Sale[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  // 🔥 Carregar vendas do backend
  useEffect(() => {
    async function load() {
      const data = await fetchSales();
      setSales(data);
    }
    load();
  }, []);

  // 🔥 Filtrar vendas pela data selecionada
  const filteredSales = sales.filter((sale) => {
    const saleDate = sale.timestamp.split('T')[0];  
    return saleDate === selectedDate;
  });

  // 🔥 Estatísticas
  const totalRevenue = filteredSales.reduce(
    (sum, sale) => sum + sale.price * sale.quantity,
    0
  );

  const salesByEmployee = filteredSales.reduce((acc, sale) => {
    const key = sale.employeeId;
    if (!acc[key]) {
      acc[key] = {
        name: sale.employeeName,
        total: 0,
        count: 0,
      };
    }
    acc[key].total += sale.price * sale.quantity;
    acc[key].count += 1;
    return acc;
  }, {} as Record<string, { name: string; total: number; count: number }>);

  const topProducts = filteredSales.reduce((acc, sale) => {
    const key = sale.productName;
    if (!acc[key]) {
      acc[key] = {
        name: sale.productName,
        count: 0,
        revenue: 0,
      };
    }
    acc[key].count += sale.quantity;
    acc[key].revenue += sale.price * sale.quantity;
    return acc;
  }, {} as Record<string, { name: string; count: number; revenue: number }>);

  const topProductsList = Object.values(topProducts)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Relatório de Vendas
              </h1>
              <p className="text-sm text-gray-600">Controle do caixa</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        
        {/* Date Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Selecionar data
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSignIcon className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Faturamento Total</p>
                <p className="text-2xl font-bold text-gray-800">
                  R$ {totalRevenue.toFixed(2)}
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
                <p className="text-sm text-gray-600">Total de Vendas</p>
                <p className="text-2xl font-bold text-gray-800">
                  {filteredSales.length}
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
                <p className="text-sm text-gray-600">Vendedores Ativos</p>
                <p className="text-2xl font-bold text-gray-800">
                  {Object.keys(salesByEmployee).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sales by Employee */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Vendas por Funcionário
          </h2>

          {Object.keys(salesByEmployee).length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Nenhuma venda registrada nesta data
            </p>
          ) : (
            <div className="space-y-3">
              {Object.values(salesByEmployee).map((employee, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {employee.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {employee.count} vendas
                    </p>
                  </div>
                  <p className="text-lg font-bold text-green-600">
                    R$ {employee.total.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Products */}
        {topProductsList.length > 0 && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Produtos Mais Vendidos
            </h2>

            <div className="space-y-3">
              {topProductsList.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-gray-400">
                      #{index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {product.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {product.count} unidades
                      </p>
                    </div>
                  </div>

                  <p className="text-lg font-bold text-green-600">
                    R$ {product.revenue.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Sales List */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Todas as Vendas
          </h2>

          {filteredSales.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Nenhuma venda registrada nesta data
            </p>
          ) : (
            <div className="space-y-2">
              {filteredSales.map((sale) => {
                const time = new Date(sale.timestamp).toLocaleTimeString(
                  'pt-BR',
                  {
                    hour: '2-digit',
                    minute: '2-digit',
                  }
                );

                return (
                  <div
                    key={sale.id}
                    className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">
                        {sale.productName}
                      </p>
                      <p className="text-sm text-gray-600">
                        {sale.employeeName} • {time}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        Qtd: {sale.quantity}
                      </p>
                      <p className="font-semibold text-green-600">
                        R$ {(sale.price * sale.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
