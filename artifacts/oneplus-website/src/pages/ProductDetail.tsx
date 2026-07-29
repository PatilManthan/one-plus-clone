import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Shield } from 'lucide-react';
import { Button } from '@/components/ui/button-variants';
import { ImageGallery } from '@/components/product/ImageGallery';
import { ColorSelector } from '@/components/product/ColorSelector';
import { StorageSelector } from '@/components/product/StorageSelector';
import { SpecsTable } from '@/components/product/SpecsTable';
import { getProductById } from '@/data/products';

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const product = getProductById(params.id || '');

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedStorage, setSelectedStorage] = useState('');
  const [showStickyBar, setShowStickyBar] = useState(false);

  const { scrollY } = useScroll();
  const stickyBarOpacity = useTransform(scrollY, [400, 500], [0, 1]);

  useEffect(() => {
    if (!product) return;
    if (product.colors?.length) setSelectedColor(product.colors[0].name);
    if (product.storage?.length) setSelectedStorage(product.storage[0].size);
  }, [product]);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#1C1C1C] mb-4">Product not found</h1>
          <Button variant="primary" onClick={() => setLocation('/store')}>
            Back to Store
          </Button>
        </div>
      </div>
    );
  }

  const currentPrice =
    product.storage?.find((s) => s.size === selectedStorage)?.price || product.price;

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Secondary Nav */}
      <motion.div
        className="sticky top-16 z-20 bg-white border-b border-[#E5E5EA]"
        style={{ opacity: stickyBarOpacity }}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-14 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h2 className="font-semibold text-[#1C1C1C]">{product.name}</h2>
            <div className="hidden md:flex gap-6 text-sm">
              <a href="#overview" className="text-[#666666] hover:text-[#FF3E30]">
                Overview
              </a>
              <a href="#specs" className="text-[#666666] hover:text-[#FF3E30]">
                Specs
              </a>
            </div>
          </div>
          <Button variant="red" size="sm" data-testid="button-sticky-buy">
            Buy now
          </Button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left - Image Gallery */}
          <div className="lg:col-span-3">
            <ImageGallery images={[product.image, product.image]} productName={product.name} />
          </div>

          {/* Right - Product Info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-[#1C1C1C] mb-2">
                {product.name}
              </h1>
              {product.storage && (
                <p className="text-sm text-[#666666]">
                  {selectedStorage} {selectedColor}
                </p>
              )}
            </div>

            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-[#1C1C1C]">{currentPrice}</p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#666666]">
              <Shield className="w-4 h-4" />
              <span>15-Day Return Policy</span>
            </div>

            <Button
              variant="primary"
              className="w-full justify-center"
              data-testid="button-offers"
            >
              Check out all offers
            </Button>

            {/* Storage Selector */}
            {product.storage && (
              <StorageSelector
                storage={product.storage}
                selectedStorage={selectedStorage}
                onStorageChange={setSelectedStorage}
              />
            )}

            {/* Color Selector */}
            {product.colors && (
              <ColorSelector
                colors={product.colors}
                selectedColor={selectedColor}
                onColorChange={setSelectedColor}
              />
            )}

            {/* Carrier Compatibility */}
            {product.category === 'phone' && (
              <button className="text-sm text-[#1C1C1C] hover:text-[#FF3E30] transition-colors">
                Check Carrier Compatibility +
              </button>
            )}

            {/* Trade-in */}
            {product.category === 'phone' && (
              <div className="border border-[#E5E5EA] rounded-lg p-6">
                <h3 className="font-semibold text-[#1C1C1C] mb-2">
                  Upgrade with OnePlus Trade-in
                </h3>
                <p className="text-sm text-[#666666] mb-4">
                  Get up to $500 off when you trade in your old device.
                </p>
                <Button variant="text" data-testid="button-tradein">
                  Learn more
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Feature Sections */}
        <div id="overview" className="mt-20 lg:mt-32 space-y-20">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1C1C1C] mb-4">
                Capture Every Moment
              </h2>
              <p className="text-lg text-[#666666]">
                Professional-grade cameras that deliver stunning clarity in any light.
                Hasselblad color calibration ensures every shot is true to life.
              </p>
            </div>
            <div className="bg-[#F7F7F7] rounded-lg aspect-video flex items-center justify-center">
              <img
                src={product.image}
                alt="Camera feature"
                className="w-3/4 h-3/4 object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#F7F7F7] rounded-lg aspect-video flex items-center justify-center order-2 lg:order-1">
              <img
                src={product.image}
                alt="Performance feature"
                className="w-3/4 h-3/4 object-contain"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#1C1C1C] mb-4">
                Unstoppable Performance
              </h2>
              <p className="text-lg text-[#666666]">
                The latest flagship processor delivers blazing-fast speeds for gaming,
                multitasking, and everything in between.
              </p>
            </div>
          </motion.div>

          {product.category === 'phone' && (
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-[#1C1C1C] mb-4">
                  All-Day Battery Life
                </h2>
                <p className="text-lg text-[#666666]">
                  Massive battery capacity with SuperVOOC fast charging. Power up in minutes,
                  last all day.
                </p>
              </div>
              <div className="bg-[#F7F7F7] rounded-lg aspect-video flex items-center justify-center">
                <img
                  src={product.image}
                  alt="Battery feature"
                  className="w-3/4 h-3/4 object-contain"
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Specs Section */}
        {product.specs && (
          <div id="specs" className="mt-20 lg:mt-32">
            <motion.h2
              className="text-3xl lg:text-4xl font-bold text-[#1C1C1C] mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Technical Specifications
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <SpecsTable specs={product.specs} />
            </motion.div>
          </div>
        )}
      </div>

      {/* Sticky Bottom Bar */}
      {showStickyBar && (
        <motion.div
          className="fixed bottom-0 left-0 right-0 bg-[#FF3E30] text-white z-30 py-4"
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
            <div>
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm">{currentPrice}</p>
            </div>
            <Button variant="secondary" className="bg-white text-[#FF3E30] hover:bg-gray-100" data-testid="button-bottom-buy">
              Buy now
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
