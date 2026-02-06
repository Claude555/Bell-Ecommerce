'use client';

import { useState } from 'react';
import { ShoppingCart, Search, Heart, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCartStore } from '@/store/cartStore';
import Link from 'next/link';
import { CartDrawer } from '@/components/cart/CartDrawer';

export function Header() {
  const totalItems = useCartStore((state) => state.totalItems);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="hidden md:flex items-center gap-6">
              <span>Welcome to BellBell.com</span>
              <Link href="/track-order" className="hover:text-gray-300">
                Track Order
              </Link>
              <Link href="/customer-support" className="hover:text-gray-300">
                Customer Support
              </Link>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <select className="bg-transparent border-none text-sm outline-none cursor-pointer">
                <option value="en">Eng</option>
                <option value="fr">Fra</option>
              </select>
              <select className="bg-transparent border-none text-sm outline-none cursor-pointer">
                <option value="usd">USD</option>
                <option value="ngn">NGN</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="text-xl font-bold hidden sm:block">BellBell</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="search"
                placeholder="Search for products..."
                className="pl-10 pr-4 w-full h-11 rounded-full border-gray-300"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <Button variant="ghost" size="icon" className="hidden md:flex relative">
              <Heart className="h-5 w-5" />
            </Button>

            {/* Account */}
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="h-5 w-5" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col space-y-4 mt-8">
                  <Link href="/" className="text-lg font-medium">
                    Home
                  </Link>
                  <Link href="/shop" className="text-lg font-medium">
                    Shop
                  </Link>
                  <Link href="/track-order" className="text-lg font-medium">
                    Track Order
                  </Link>
                  <Link href="/support" className="text-lg font-medium">
                    Support
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="border-t">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 h-12 overflow-x-auto scrollbar-hide">
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Woman's Fashion
            </Link>
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Men's Fashion
            </Link>
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Electronics
            </Link>
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Home & Lifestyle
            </Link>
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Sports & Outdoor
            </Link>
            <Link href="/" className="text-sm font-medium whitespace-nowrap hover:text-orange-500">
              Baby's & Toys
            </Link>
          </nav>
        </div>
      </div>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}