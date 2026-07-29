import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Color {
  name: string;
  value: string;
}

interface ColorSelectorProps {
  colors: Color[];
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export function ColorSelector({ colors, selectedColor, onColorChange }: ColorSelectorProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-[#1C1C1C]">Color</h4>
      <div className="flex gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;
          
          return (
            <button
              key={color.name}
              onClick={() => onColorChange(color.name)}
              className="relative group"
              data-testid={`color-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <motion.div
                className="w-12 h-12 rounded-full border-2 transition-all"
                style={{
                  backgroundColor: color.value,
                  borderColor: isSelected ? '#FF3E30' : '#E5E5EA',
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white drop-shadow-lg" />
                  </div>
                )}
              </motion.div>
              <p className="text-xs text-[#666666] mt-2 max-w-[60px] text-center">
                {color.name}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
