import { motion } from 'framer-motion';
import { ProductCard } from '@/components/ui/ProductCard';
import { getProductsByCategory, products } from '@/data/products';

export default function Wearables() {
  const wearables = getProductsByCategory('wearable');
  const audio = getProductsByCategory('audio');
  const allWearables = [...wearables, ...audio];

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
            Wearables.
          </motion.h1>
          <motion.p
            className="text-xl text-[#666666]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Every beat, every step.
          </motion.p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allWearables.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
