'use client';

import { categories } from '@/data/products';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function CategoryIcons() {
  return (
    <section className="py-12 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Browse By Category</h2>
          <p className="text-muted-foreground">Explore our wide range of products</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/category/${category.slug}`}>
                <div className="group relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br from-orange-50 to-pink-50 hover:shadow-2xl transition-all duration-300">
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col items-center justify-end p-4 text-white">
                    <div className="text-4xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="font-bold text-sm md:text-base text-center">
                      {category.name}
                    </h3>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 border-2 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}