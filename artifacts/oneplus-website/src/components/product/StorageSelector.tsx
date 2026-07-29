import { motion } from 'framer-motion';

interface Storage {
  size: string;
  price: string;
}

interface StorageSelectorProps {
  storage: Storage[];
  selectedStorage: string;
  onStorageChange: (storage: string) => void;
}

export function StorageSelector({ storage, selectedStorage, onStorageChange }: StorageSelectorProps) {
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-[#1C1C1C]">Storage</h4>
      <div className="space-y-2">
        {storage.map((option) => {
          const isSelected = selectedStorage === option.size;
          
          return (
            <button
              key={option.size}
              onClick={() => onStorageChange(option.size)}
              className="relative w-full"
              data-testid={`storage-${option.size.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <motion.div
                className="border-2 rounded-lg p-4 text-left transition-all"
                style={{
                  borderColor: isSelected ? '#FF3E30' : '#E5E5EA',
                  backgroundColor: isSelected ? '#FFF5F4' : 'white',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-[#1C1C1C]">{option.size}</p>
                  </div>
                  <p className="text-sm font-semibold text-[#1C1C1C]">{option.price}</p>
                </div>
                {isSelected && (
                  <motion.div
                    className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#FF3E30] flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </motion.div>
                )}
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
