'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { CartItem as CartItemType } from '@/types';
import Image from 'next/image';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="relative h-24 w-24 overflow-hidden rounded-lg border-2 border-gray-100 flex-shrink-0 bg-gray-50">
        <Image
          src={item.images[0]}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex justify-between">
          <div className="flex-1 pr-2">
            <h4 className="font-bold text-sm line-clamp-2">{item.name}</h4>
            {item.brand && (
              <p className="text-xs text-gray-500 font-medium">{item.brand}</p>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0 hover:bg-red-50 rounded-full"
            onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>

        {(item.selectedSize || item.selectedColor) && (
          <div className="flex items-center gap-2 text-xs text-gray-500">
            {item.selectedSize && <span className="bg-gray-100 px-2 py-1 rounded">Size: {item.selectedSize}</span>}
            {item.selectedColor && <span className="bg-gray-100 px-2 py-1 rounded">{item.selectedColor}</span>}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-white rounded-md"
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.selectedSize,
                  item.selectedColor,
                  item.quantity - 1
                )
              }
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 hover:bg-white rounded-md"
              onClick={() =>
                updateQuantity(
                  item.id,
                  item.selectedSize,
                  item.selectedColor,
                  item.quantity + 1
                )
              }
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <span className="font-bold text-lg text-orange-500">
            {formatCurrency(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}