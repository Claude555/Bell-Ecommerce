'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw } from 'lucide-react';
import { formatCurrency, cn } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { toast } from 'sonner';

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      toast.error('Please select a size');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize, selectedColor?.name);
    }
    
    toast.success('Added to cart!', {
      description: `${product.name} ${selectedSize ? `- Size ${selectedSize}` : ''}`,
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Navigate to cart/checkout
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Product Name & Badge */}
      <div>
        {product.badge && (
          <Badge className="mb-2 bg-orange-500">{product.badge}</Badge>
        )}
        <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
          {product.name}
        </h1>
        {product.brand && (
          <p className="text-sm text-muted-foreground mt-1">by {product.brand}</p>
        )}
      </div>

      {/* Rating & Reviews */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                'h-5 w-5',
                i < Math.floor(product.rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              )}
            />
          ))}
        </div>
        <span className="text-sm font-medium">{product.rating}</span>
        <Separator orientation="vertical" className="h-4" />
        <span className="text-sm text-muted-foreground">
          ({product.reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-4xl font-bold text-orange-500">
          {formatCurrency(product.price)}
        </span>
        {product.originalPrice && (
          <>
            <span className="text-xl text-muted-foreground line-through">
              {formatCurrency(product.originalPrice)}
            </span>
            {product.discount && (
              <Badge variant="destructive" className="text-base">
                -{product.discount}% OFF
              </Badge>
            )}
          </>
        )}
      </div>

      <Separator />

      {/* Description */}
      <div>
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
      </div>

      {/* Colors */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Color</h3>
            <span className="text-sm text-muted-foreground">{selectedColor?.name}</span>
          </div>
          <div className="flex gap-3">
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                className={cn(
                  'relative h-12 w-12 rounded-full border-2 transition-all',
                  selectedColor?.name === color.name
                    ? 'border-orange-500 ring-2 ring-orange-500 ring-offset-2'
                    : 'border-gray-300 hover:border-gray-400'
                )}
                style={{ backgroundColor: color.hex }}
              >
                {selectedColor?.name === color.name && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-white shadow-lg" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sizes */}
      {product.sizes && product.sizes.length > 0 && (
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-semibold">Size</h3>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  'border rounded-lg py-3 font-medium transition-all',
                  selectedSize === size
                    ? 'border-orange-500 bg-orange-500 text-white'
                    : 'border-gray-300 hover:border-gray-400'
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quantity */}
      <div>
        <h3 className="font-semibold mb-3">Quantity</h3>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </Button>
          <span className="w-12 text-center font-medium">{quantity}</span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </Button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-4">
        <Button
          size="lg"
          className="w-full bg-orange-500 hover:bg-orange-600"
          onClick={handleBuyNow}
          disabled={!product.inStock}
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          {product.inStock ? 'Buy Now' : 'Out of Stock'}
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="w-full"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          Add to Cart
        </Button>
        <Button size="lg" variant="outline" className="w-full">
          <Heart className="mr-2 h-5 w-5" />
          Add to Wishlist
        </Button>
      </div>

      <Separator />

      {/* Features */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <Truck className="h-5 w-5 text-muted-foreground" />
          <span>Free delivery on orders over ₦100,000</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
          <span>30-day easy returns</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Shield className="h-5 w-5 text-muted-foreground" />
          <span>1-year warranty included</span>
        </div>
      </div>
    </div>
  );
}