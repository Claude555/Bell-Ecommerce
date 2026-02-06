export interface Product {
  id: string;
  name: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  subcategory?: string;
  images: string[];
  sizes?: string[];
  colors?: ProductColor[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  badge?: 'Flash Sale' | 'New' | 'Best Seller';
  discount?: number;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
}

export interface FlashSaleTimer {
  hours: number;
  minutes: number;
  seconds: number;
}

export interface Store {
  id: string;
  name: string;
  logo: string;
  rating: number;
  products: Product[];
}