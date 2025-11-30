import React, { useState } from 'react';
import { Sale } from '../types';
import { XIcon } from 'lucide-react';
interface EditSaleModalProps {
  sale: Sale;
  onSave: (sale: Sale) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}
export function EditSaleModal({
  sale,
  onSave,
  onDelete,
  onClose
}: EditSaleModalProps) {
  const [quantity, setQuantity] = useState(sale.quantity);
  const handleSave = () => {
    onSave({
      ...sale,
      quantity
    });
    onClose();
  };
  const handleDelete = () => {
    if (window.confirm('Tem certeza que deseja excluir esta venda?')) {
      onDelete(sale.id);
      onClose();
    }
  };
  return <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Editar Venda</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Produto
            </label>
            <p className="text-gray-900 font-semibold">{sale.productName}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preço unitário
            </label>
            <p className="text-gray-900">R$ {sale.price.toFixed(2)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantidade
            </label>
            <input type="number" min="1" value={quantity} onChange={e => setQuantity(parseInt(e.target.value) || 1)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600">Total</p>
            <p className="text-2xl font-bold text-green-600">
              R$ {(sale.price * quantity).toFixed(2)}
            </p>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={handleDelete} className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
              Excluir
            </button>
            <button onClick={handleSave} className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>;
}