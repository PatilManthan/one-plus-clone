import { motion } from 'framer-motion';
import { Search, HelpCircle, MessageCircle, Users, Shield, Wrench } from 'lucide-react';

const supportCategories = [
  {
    icon: HelpCircle,
    title: 'FAQs',
    description: 'Find answers to common questions about OnePlus products',
  },
  {
    icon: MessageCircle,
    title: 'Contact Us',
    description: 'Get in touch with our customer support team',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Connect with other OnePlus users and enthusiasts',
  },
  {
    icon: Shield,
    title: 'Warranty',
    description: 'Learn about warranty coverage and protection plans',
  },
  {
    icon: Wrench,
    title: 'Repair',
    description: 'Schedule a repair or check your repair status',
  },
  {
    icon: Search,
    title: 'Product Registration',
    description: 'Register your OnePlus device for extended benefits',
  },
];

export default function Support() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-[#F7F7F7]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.h1
            className="text-4xl lg:text-6xl font-bold text-[#1C1C1C] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Support.
          </motion.h1>
          <motion.p
            className="text-xl text-[#666666] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We're here to help.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666666]" />
              <input
                type="text"
                placeholder="Search for help..."
                className="w-full pl-12 pr-4 py-4 rounded-full border border-[#E5E5EA] focus:outline-none focus:border-[#FF3E30] transition-colors"
                data-testid="input-support-search"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Categories */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.title}
                  className="bg-[#F7F7F7] rounded-lg p-8 text-left hover:shadow-lg hover:-translate-y-1 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  data-testid={`card-${category.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="w-8 h-8 text-[#FF3E30] mb-4" />
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">{category.title}</h3>
                  <p className="text-sm text-[#666666]">{category.description}</p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-[#1C1C1C] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <h2 className="text-2xl font-bold mb-8">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-4">Shopping Help</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Order Status</li>
                <li>Shipping & Delivery</li>
                <li>Returns & Refunds</li>
                <li>Payment Options</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Software Updates</li>
                <li>User Manuals</li>
                <li>Troubleshooting</li>
                <li>Accessories</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Service & Repair</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Service Centers</li>
                <li>Warranty Claims</li>
                <li>Out of Warranty Repair</li>
                <li>Parts & Labor Pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
