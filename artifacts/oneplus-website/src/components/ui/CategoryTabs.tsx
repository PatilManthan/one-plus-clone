import { motion } from 'framer-motion';
import { Smartphone, Watch, Tablet, Headphones, Cable, Gift } from 'lucide-react';
import { Badge } from './badge-variants';

const categories = [
  { id: 'phones', label: 'Phones', icon: Smartphone, badge: 'New' },
  { id: 'wearables', label: 'Wearables', icon: Watch },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'audio', label: 'Audio', icon: Headphones },
  { id: 'cables', label: 'Power & Cables', icon: Cable },
  { id: 'redcoins', label: 'RedCoins Shop', icon: Gift },
];

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
      {categories.map((category) => {
        const Icon = category.icon;
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className="relative flex items-center gap-2 px-6 py-3 rounded-full border border-[#E5E5EA] bg-white hover:border-[#FF3E30] transition-all whitespace-nowrap"
            data-testid={`tab-${category.id}`}
          >
            <Icon className="w-4 h-4" />
            <span className="text-sm font-medium">{category.label}</span>
            {category.badge && <Badge variant="new">{category.badge}</Badge>}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 border-2 border-[#FF3E30] rounded-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
