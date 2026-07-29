import { Link } from 'wouter';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { mainNavigation } from '@/data/navigation';
import { useState } from 'react';

export function Navbar() {
  const scrollY = useScrollPosition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const isScrolled = scrollY > 20;

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        initial={false}
        animate={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 1)',
          backdropFilter: isScrolled ? 'blur(10px)' : 'blur(0px)',
        }}
        style={{
          borderBottom: isScrolled ? '1px solid #E5E5EA' : '1px solid transparent',
        }}
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-[#FF3E30] font-bold text-xl">
                <span className="text-2xl">1+</span>
                <span className="text-sm tracking-wider">ONEPLUS</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {mainNavigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#1C1C1C] hover:text-[#FF3E30] transition-colors relative group"
                >
                  {item.label}
                  {item.label === 'Store' && (
                    <span className="ml-1 text-[10px] px-1.5 py-0.5 bg-[#FF3E30] text-white rounded-full">
                      New
                    </span>
                  )}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF3E30] group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-6">
              <button className="text-[#1C1C1C] hover:text-[#FF3E30] transition-colors" data-testid="button-cart">
                <ShoppingBag className="w-5 h-5" />
              </button>
              <button className="text-[#1C1C1C] hover:text-[#FF3E30] transition-colors" data-testid="button-account">
                <User className="w-5 h-5" />
              </button>
              <button
                className="lg:hidden text-[#1C1C1C]"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 bg-white border-b border-[#E5E5EA] z-40 lg:hidden"
          >
            <div className="max-w-[1440px] mx-auto px-6 py-6">
              <div className="flex flex-col gap-4">
                {mainNavigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-base text-[#1C1C1C] hover:text-[#FF3E30] transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
