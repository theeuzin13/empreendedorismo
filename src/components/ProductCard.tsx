import React from 'react';
import { Product } from '../types';
interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}
export function ProductCard({
  product,
  onSelect
}: ProductCardProps) {
  return <button onClick={() => onSelect(product)} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-200 active:scale-95 transform">
      <div className="flex flex-col items-center gap-2">
        <div className="text-4xl">
          {product.category === 'Salgados' && '🥐'}
          {product.category === 'Bebidas' && '🥤'}
          {product.category === 'Doces' && '🍰'}
          {product.category === 'Lanches' && '🥪'}
        </div>
        <h3 className="font-semibold text-gray-800 text-center">
          {product.name}
        </h3>
        <p className="text-lg font-bold text-green-600">
          R$ {product.price.toFixed(2)}
        </p>
      </div>
    </button>;
}