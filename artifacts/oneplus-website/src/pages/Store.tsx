import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import { CategoryTabs } from '@/components/ui/CategoryTabs';
import { products } from '@/data/products';

export default function Store() {
  const [activeCategory, setActiveCategory] = useState('phones');

  const filteredProducts = products.filter((p) => {
    if (activeCategory === 'phones') return p.category === 'phone';
    if (activeCategory === 'wearables') return p.category === 'wearable';
    if (activeCategory === 'tablet') return p.category === 'tablet';
    if (activeCategory === 'audio') return p.category === 'audio';
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-[#F7F7F7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.h1
            className="text-4xl lg:text-6xl font-bold text-[#1C1C1C] mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Store.
          </motion.h1>
          <motion.p
            className="text-xl text-[#666666]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Never settle for anything less.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 border-b border-[#E5E5EA] sticky top-16 bg-white z-10">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
