'use client';

import { products } from '@/data/products';
import { ProductCard } from '@/components/product/ProductCard';
import { useFlashSaleTimer } from '@/hooks/useFlashSaleTimer';
import { Flame, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function FlashSale() {
  const timeLeft = useFlashSaleTimer();
  const flashSaleProducts = products.filter((p) => p.badge === 'Flash Sale').slice(0, 5);

  return (
    <section className="py-12 bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            {/* Title with Icon */}
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                <Flame className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Flash Sale
                </h2>
                <p className="text-sm text-muted-foreground">Limited time offers</p>
              </div>
            </div>

            {/* Timer */}
            <div className="hidden md:block">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="text-white text-sm font-semibold">Ends in:</span>
                  <div className="flex items-center gap-1">
                    <div className="bg-white rounded-lg px-3 py-2 min-w-[50px] text-center">
                      <span className="text-orange-600 font-bold text-xl">
                        {String(timeLeft.hours).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-white font-bold">:</span>
                    <div className="bg-white rounded-lg px-3 py-2 min-w-[50px] text-center">
                      <span className="text-orange-600 font-bold text-xl">
                        {String(timeLeft.minutes).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-white font-bold">:</span>
                    <div className="bg-white rounded-lg px-3 py-2 min-w-[50px] text-center">
                      <span className="text-orange-600 font-bold text-xl">
                        {String(timeLeft.seconds).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link href="/">
            <Button variant="outline" className="gap-2 rounded-full font-semibold border-2 hover:bg-orange-50">
              See All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile Timer */}
        <div className="md:hidden mb-6">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 shadow-xl">
            <div className="flex items-center justify-center gap-2">
              <span className="text-white text-sm font-semibold">Ends in:</span>
              <div className="flex items-center gap-1">
                <div className="bg-white rounded-lg px-2 py-1 min-w-[40px] text-center">
                  <span className="text-orange-600 font-bold text-lg">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-white font-bold">:</span>
                <div className="bg-white rounded-lg px-2 py-1 min-w-[40px] text-center">
                  <span className="text-orange-600 font-bold text-lg">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-white font-bold">:</span>
                <div className="bg-white rounded-lg px-2 py-1 min-w-[40px] text-center">
                  <span className="text-orange-600 font-bold text-lg">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {flashSaleProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}