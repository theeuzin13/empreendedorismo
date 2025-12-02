import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../services/product.service';
import {
  ArrowLeftIcon,
  PlusIcon,
  EditIcon,
  TrashIcon
} from 'lucide-react';

export function ManageProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Salgados'
  });

  const categories = ['Salgados', 'Bebidas', 'Doces', 'Lanches'];

  // 🔥 Carregar produtos do backend
  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    const data = await fetchProducts();
    setProducts(data);
  }

  // 🔥 Enviar formulário
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const formattedProduct = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category
    };

    if (editingProduct) {
      await updateProduct(editingProduct.id, formattedProduct);
    } else {
      await createProduct(formattedProduct);
    }

    resetForm();
    loadProducts();
  }

  async function handleDelete(id: string) {
    const ok = window.confirm("Tem certeza que deseja excluir este produto?");
    if (!ok) return;

    await deleteProduct(id);
    loadProducts();
  }

  function handleEdit(product: Product) {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category
    });
    setIsAdding(true);
  }

  function resetForm() {
    setFormData({
      name: '',
      price: '',
      category: 'Salgados'
    });
    setEditingProduct(null);
    setIsAdding(false);
  }

  // 🔥 Agrupar produtos por categoria
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin')}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Gerenciar Produtos
              </h1>
              <p className="text-sm text-gray-600">
                Adicione ou edite produtos
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-4xl mx-auto p-4">

        {!isAdding ? (
          <>
            {/* Botão adicionar */}
            <button
              onClick={() => setIsAdding(true)}
              className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
            >
              <PlusIcon className="w-5 h-5" />
              Adicionar Produto
            </button>

            {/* Lista agrupada */}
            <div className="space-y-6">
              {Object.entries(groupedProducts).map(([category, items]) => (
                <div key={category}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    {category}
                  </h3>

                  <div className="space-y-2">
                    {items.map(product => (
                      <div
                        key={product.id}
                        className="bg-white rounded-lg p-4 shadow-sm flex items-center justify-between"
                      >
                        <div>
                          <h4 className="font-semibold text-gray-800">
                            {product.name}
                          </h4>
                          <p className="text-sm text-green-600 font-medium">
                            R$ {product.price.toFixed(2)}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 hover:bg-blue-50 rounded-lg text-blue-600"
                          >
                            <EditIcon className="w-5 h-5" />
                          </button>

                          <button
                            onClick={() => handleDelete(product.id)}
                            className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                          >
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          // 🔥 Formulário
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingProduct ? "Editar Produto" : "Adicionar Produto"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Produto
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Preço */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preço (R$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Categoria */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoria
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Botões */}
              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  {editingProduct ? "Atualizar" : "Adicionar"}
                </button>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  );
}
