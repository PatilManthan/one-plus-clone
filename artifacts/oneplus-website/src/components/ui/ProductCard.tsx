import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from './button-variants';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const detailPath = `/${product.category}/${product.id}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={detailPath}>
        <div
          className="bg-[#F7F7F7] rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          data-testid={`card-product-${product.id}`}
        >
          <div className="aspect-[4/3] relative overflow-hidden bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-8 transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-[#1C1C1C] mb-1">{product.name}</h3>
            <p className="text-sm text-[#666666] mb-4">{product.tagline}</p>
            <p className="text-lg font-semibold text-[#1C1C1C] mb-4">
              {product.priceFrom && 'From '}
              {product.price}
            </p>
            <div className="flex gap-3">
              <Button variant="primary" size="sm" data-testid={`button-buy-${product.id}`}>
                Buy now
              </Button>
              <Button variant="text" size="sm" data-testid={`button-learn-${product.id}`}>
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
