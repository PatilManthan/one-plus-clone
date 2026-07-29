import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button-variants';
import { ProductCard } from '@/components/ui/ProductCard';
import { getProductById } from '@/data/products';

export default function Home() {
  const oneplus15 = getProductById('oneplus-15');
  const oneplus15r = getProductById('oneplus-15r');
  const padGo2 = getProductById('oneplus-pad-go-2');
  const watch3 = getProductById('oneplus-watch-3');
  const budsPro3 = getProductById('oneplus-buds-pro-3');

  return (
    <div className="min-h-screen">
      {/* Hero Split Section */}
      <section className="h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half - OnePlus 15 */}
        <motion.div
          className="relative bg-[#1C1C1C] text-white flex items-center justify-center p-8 lg:p-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-lg space-y-6 text-center lg:text-left">
            <motion.h1
              className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Power On.
              <br />
              Limits Off.
            </motion.h1>
            <motion.p
              className="text-xl lg:text-2xl font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              OnePlus 15
            </motion.p>
            <motion.p
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              From $899.99
            </motion.p>
            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link href="/phone/oneplus-15">
                <Button variant="red" data-testid="button-buy-oneplus-15">
                  Buy now
                </Button>
              </Link>
              <Link href="/phone/oneplus-15">
                <Button variant="text" className="text-white hover:text-[#FF3E30]" data-testid="button-learn-oneplus-15">
                  Learn more
                </Button>
              </Link>
            </motion.div>
          </div>
          <div className="absolute bottom-0 right-0 w-2/3 h-2/3 opacity-30">
            <img
              src={oneplus15?.image}
              alt="OnePlus 15"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        {/* Right Half - OnePlus 15R */}
        <motion.div
          className="relative bg-white text-[#1C1C1C] flex items-center justify-center p-8 lg:p-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="max-w-lg space-y-6 text-center lg:text-left">
            <motion.h1
              className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              A Mind Blowing
              <br />
              Battery.
            </motion.h1>
            <motion.p
              className="text-xl lg:text-2xl font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              OnePlus 15R
            </motion.p>
            <motion.p
              className="text-lg text-[#666666]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              From $699.99
            </motion.p>
            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link href="/phone/oneplus-15r">
                <Button variant="primary" data-testid="button-buy-oneplus-15r">
                  Buy now
                </Button>
              </Link>
              <Link href="/phone/oneplus-15r">
                <Button variant="text" data-testid="button-learn-oneplus-15r">
                  Learn more
                </Button>
              </Link>
            </motion.div>
          </div>
          <div className="absolute bottom-0 left-0 w-2/3 h-2/3 opacity-20">
            <img
              src={oneplus15r?.image}
              alt="OnePlus 15R"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>
      </section>

      {/* Product Showcase Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {padGo2 && <ProductCard product={padGo2} index={0} />}
            {watch3 && <ProductCard product={watch3} index={1} />}
          </div>
          <div className="mt-8">
            {budsPro3 && <ProductCard product={budsPro3} index={2} />}
          </div>
        </div>
      </section>

      {/* Never Settle CTA */}
      <section className="py-20 bg-[#F7F7F7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            className="text-4xl lg:text-5xl font-bold text-[#1C1C1C] mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Never Settle
          </motion.h2>
          <motion.p
            className="text-lg text-[#666666] mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover premium devices built for speed, innovation, and excellence.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/store">
              <Button variant="red" data-testid="button-explore-store">
                Explore Store
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
