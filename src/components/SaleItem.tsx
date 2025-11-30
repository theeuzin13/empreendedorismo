import React from 'react';
import { Sale } from '../types';
import { EditIcon } from 'lucide-react';
interface SaleItemProps {
  sale: Sale;
  onEdit?: (sale: Sale) => void;
  canEdit?: boolean;
}
export function SaleItem({
  sale,
  onEdit,
  canEdit = false
}: SaleItemProps) {
  const date = new Date(sale.timestamp);
  const timeString = date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800">{sale.productName}</h4>
          <p className="text-sm text-gray-600">Vendedor: {sale.employeeName}</p>
          <p className="text-xs text-gray-500">{timeString}</p>
        </div>
        <div className="flex items-start gap-3">
          <div className="text-right">
            <p className="text-sm text-gray-600">Qtd: {sale.quantity}</p>
            <p className="font-bold text-green-600">
              R$ {(sale.price * sale.quantity).toFixed(2)}
            </p>
          </div>
          {canEdit && onEdit && <button onClick={() => onEdit(sale)} className="p-2 hover:bg-blue-50 rounded-lg text-blue-600">
              <EditIcon className="w-4 h-4" />
            </button>}
        </div>
      </div>
    </div>;
}