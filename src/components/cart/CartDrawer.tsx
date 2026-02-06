'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { CartItem } from './CartItem';
import { CheckoutModal } from './CheckoutModal';
import { ShoppingBag, X, Package } from 'lucide-react';
import { useState } from 'react';

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { items, totalPrice, totalItems } = useCartStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const shipping = totalPrice > 100000 ? 0 : 5000;
  const tax = totalPrice * 0.075;
  const total = totalPrice + shipping + tax;

  const handleCheckout = () => {
    setCheckoutOpen(true);
    onOpenChange(false);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="flex w-full flex-col sm:max-w-lg bg-white p-0">
          {/* Header */}
          <SheetHeader className="px-6 py-4 border-b bg-gradient-to-r from-orange-50 to-pink-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                  <ShoppingBag className="h-5 w-5 text-white" />
                </div>
                <div>
                  <SheetTitle className="text-xl font-bold">Shopping Cart</SheetTitle>
                  <p className="text-sm text-muted-foreground">{totalItems} items</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onOpenChange(false)}
                className="rounded-full hover:bg-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </SheetHeader>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center space-y-4 bg-white px-6">
              <div className="h-24 w-24 rounded-full bg-orange-50 flex items-center justify-center">
                <Package className="h-12 w-12 text-orange-500" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold mb-2">Your cart is empty</p>
                <p className="text-sm text-muted-foreground">
                  Add some products to get started
                </p>
              </div>
              <Button 
                onClick={() => onOpenChange(false)}
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white rounded-full px-8"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-auto py-4 px-6 bg-gray-50">
                <div className="space-y-4">
                  {items.map((item) => (
                    <CartItem
                      key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                      item={item}
                    />
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="border-t bg-white px-6 py-6 space-y-4">
                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">{formatCurrency(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : ''}`}>
                      {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (7.5%)</span>
                    <span className="font-semibold">{formatCurrency(tax)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-orange-500 text-2xl">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>

                {/* Free Shipping Notice */}
                {totalPrice < 100000 && (
                  <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-orange-200 rounded-xl p-3">
                    <p className="text-xs text-orange-800 font-semibold text-center">
                      🎉 Add {formatCurrency(100000 - totalPrice)} more for FREE shipping!
                    </p>
                  </div>
                )}

                {/* Buttons */}
                <div className="space-y-3">
                  <Button 
                    className="w-full h-12 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-base" 
                    size="lg"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-12 border-2 rounded-xl font-semibold hover:bg-gray-50"
                    onClick={() => onOpenChange(false)}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}