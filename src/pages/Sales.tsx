import { HistoryIcon, LogOutIcon, ShoppingCartIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EditSaleModal } from '../components/EditSaleModal';
import { ProductCard } from '../components/ProductCard';
import { SaleItem } from '../components/SaleItem';
import { Product, Sale } from '../types';
import { storage } from '../utils/storage';
export function Sales() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(storage.getCurrentUser());
  const [products] = useState<Product[]>(storage.getProducts());
  const [todaySales, setTodaySales] = useState<Sale[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [editingSale, setEditingSale] = useState<Sale | null>(null);
  useEffect(() => {
    if (!currentUser || currentUser.role !== 'employee') {
      navigate('/');
      return;
    }
    loadTodaySales();
  }, [currentUser, navigate]);
  const loadTodaySales = () => {
    const allSales = storage.getSales();
    const today = new Date().setHours(0, 0, 0, 0);
    const filtered = allSales.filter(sale => {
      const saleDate = new Date(sale.timestamp).setHours(0, 0, 0, 0);
      return saleDate === today && sale.employeeId === currentUser?.employeeId;
    });
    setTodaySales(filtered.reverse());
  };
  const handleProductSelect = (product: Product) => {
    if (!currentUser) return;
    const sale: Sale = {
      id: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      price: product.price,
      employeeId: currentUser.employeeId!,
      employeeName: currentUser.name,
      timestamp: Date.now().toString(),
      quantity: 1
    };
    storage.addSale(sale);
    loadTodaySales();
  };
  const handleSaveEdit = (sale: Sale) => {
    storage.updateSale(sale);
    loadTodaySales();
  };
  const handleDeleteSale = (id: string) => {
    storage.deleteSale(id);
    loadTodaySales();
  };
  const handleLogout = () => {
    storage.setCurrentUser(null);
    navigate('/');
  };
  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === 'Todos' ? products : products.filter(p => p.category === selectedCategory);
  const totalToday = todaySales.reduce((sum, sale) => sum + sale.price * sale.quantity, 0);
  if (!currentUser) return null;
  return <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Água na Boca IF
              </h1>
              <p className="text-sm text-gray-600">
                Vendedor:{' '}
                <span className="font-semibold">{currentUser.name}</span>
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => navigate('/history')} className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100">
                <HistoryIcon className="w-5 h-5" />
              </button>
              <button onClick={handleLogout} className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100">
                <LogOutIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto p-4">
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm mb-1">
                Total de vendas hoje
              </p>
              <p className="text-3xl font-bold">R$ {totalToday.toFixed(2)}</p>
              <p className="text-green-100 text-sm mt-1">
                {todaySales.length} vendas
              </p>
            </div>
            <ShoppingCartIcon className="w-16 h-16 text-green-200 opacity-50" />
          </div>
        </div>
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {categories.map(category => <button key={category} onClick={() => setSelectedCategory(category)} className={`px-4 py-2 rounded-full whitespace-nowrap font-medium transition-colors ${selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}>
                {category}
              </button>)}
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Produtos</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map(product => <ProductCard key={product.id} product={product} onSelect={handleProductSelect} />)}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Minhas vendas de hoje
          </h2>
          {todaySales.length === 0 ? <div className="bg-white rounded-lg p-8 text-center text-gray-500">
              Nenhuma venda registrada hoje
            </div> : <div className="space-y-3">
              {todaySales.map(sale => <SaleItem key={sale.id} sale={sale} onEdit={setEditingSale} canEdit={true} />)}
            </div>}
        </div>
      </div>
      {editingSale && <EditSaleModal sale={editingSale} onSave={handleSaveEdit} onDelete={handleDeleteSale} onClose={() => setEditingSale(null)} />}
    </div>;
}