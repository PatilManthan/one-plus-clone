export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'phone' | 'tablet' | 'wearable' | 'audio';
  price: string;
  priceFrom?: boolean;
  image: string;
  colors?: { name: string; value: string }[];
  storage?: { size: string; price: string }[];
  specs?: {
    display?: string;
    processor?: string;
    camera?: string;
    battery?: string;
    ram?: string;
    storage?: string;
    os?: string;
  };
  features?: {
    title: string;
    description: string;
    image: string;
  }[];
}

export const products: Product[] = [
  {
    id: 'oneplus-15',
    name: 'OnePlus 15',
    tagline: 'Power On. Limits Off.',
    category: 'phone',
    price: '$899.99',
    priceFrom: true,
    image: '/generated/oneplus-15.jpg',
    colors: [
      { name: 'Infinite Black', value: '#1C1C1C' },
      { name: 'Sand Storm', value: '#D4C4A8' },
    ],
    storage: [
      { size: '12 GB RAM + 256 GB ROM', price: '$899.99' },
      { size: '16 GB RAM + 512 GB ROM', price: '$999.99' },
    ],
    specs: {
      display: '6.82" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Triple Camera',
      battery: '5400mAh Fast Charging',
      ram: '12/16 GB',
      storage: '256/512 GB',
      os: 'OxygenOS 15',
    },
  },
  {
    id: 'oneplus-15r',
    name: 'OnePlus 15R',
    tagline: 'A Mind Blowing Battery.',
    category: 'phone',
    price: '$699.99',
    priceFrom: true,
    image: '/generated/oneplus-15r.jpg',
    colors: [
      { name: 'Nebula Noir', value: '#2C2C3C' },
      { name: 'Forest Green', value: '#2F5233' },
    ],
    storage: [
      { size: '8 GB RAM + 128 GB ROM', price: '$699.99' },
      { size: '12 GB RAM + 256 GB ROM', price: '$799.99' },
    ],
    specs: {
      display: '6.74" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 2',
      camera: '50MP Dual Camera',
      battery: '5500mAh SuperVOOC',
      ram: '8/12 GB',
      storage: '128/256 GB',
      os: 'OxygenOS 15',
    },
  },
  {
    id: 'oneplus-13',
    name: 'OnePlus 13',
    tagline: 'Flagship Performance',
    category: 'phone',
    price: '$799.99',
    priceFrom: true,
    image: '/generated/oneplus-13.jpg',
    colors: [
      { name: 'Midnight Black', value: '#0F0F0F' },
      { name: 'Arctic Blue', value: '#4A6FA5' },
    ],
    storage: [
      { size: '8 GB RAM + 256 GB ROM', price: '$799.99' },
      { size: '12 GB RAM + 512 GB ROM', price: '$899.99' },
    ],
    specs: {
      display: '6.7" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 2',
      camera: '48MP Triple Camera',
      battery: '5000mAh',
      ram: '8/12 GB',
      storage: '256/512 GB',
      os: 'OxygenOS 14',
    },
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    tagline: 'Timeless Excellence',
    category: 'phone',
    price: '$649.99',
    priceFrom: true,
    image: '/generated/oneplus-12.jpg',
    colors: [
      { name: 'Glacial White', value: '#E8E8E8' },
      { name: 'Volcanic Black', value: '#1A1A1A' },
    ],
    storage: [
      { size: '8 GB RAM + 128 GB ROM', price: '$649.99' },
      { size: '12 GB RAM + 256 GB ROM', price: '$749.99' },
    ],
    specs: {
      display: '6.7" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 1',
      camera: '48MP Triple Camera',
      battery: '4800mAh',
      ram: '8/12 GB',
      storage: '128/256 GB',
      os: 'OxygenOS 14',
    },
  },
  {
    id: 'oneplus-pad-go-2',
    name: 'OnePlus Pad Go 2',
    tagline: 'Designed for Your Flow',
    category: 'tablet',
    price: '$399.99',
    priceFrom: true,
    image: '/generated/oneplus-pad-go-2.jpg',
    specs: {
      display: '11.35" LCD 90Hz',
      processor: 'MediaTek Helio G99',
      battery: '8000mAh',
      ram: '8 GB',
      storage: '128/256 GB',
      os: 'OxygenOS for Pad',
    },
  },
  {
    id: 'oneplus-pad-2',
    name: 'OnePlus Pad 2',
    tagline: 'Premium Productivity',
    category: 'tablet',
    price: '$549.99',
    image: '/generated/oneplus-pad-2.jpg',
    specs: {
      display: '12.1" LCD 144Hz',
      processor: 'Snapdragon 8 Gen 3',
      battery: '9510mAh',
      ram: '12 GB',
      storage: '256 GB',
      os: 'OxygenOS for Pad',
    },
  },
  {
    id: 'oneplus-watch-3',
    name: 'OnePlus Watch 3',
    tagline: 'Every Beat, Every Step',
    category: 'wearable',
    price: '$299.99',
    image: '/generated/oneplus-watch-3.jpg',
    specs: {
      display: '1.43" AMOLED',
      battery: '500mAh - 14 days',
      os: 'RTOS + Wear OS',
    },
  },
  {
    id: 'oneplus-watch-2',
    name: 'OnePlus Watch 2',
    tagline: 'Dual Engine Performance',
    category: 'wearable',
    price: '$199.99',
    image: '/generated/oneplus-watch-2.jpg',
    specs: {
      display: '1.39" AMOLED',
      battery: '500mAh - 12 days',
      os: 'Wear OS',
    },
  },
  {
    id: 'oneplus-buds-pro-3',
    name: 'OnePlus Buds Pro 3',
    tagline: 'Perfection at Play',
    category: 'audio',
    price: '$129.99',
    image: '/generated/oneplus-buds-pro-3.jpg',
    specs: {
      battery: '43 hours with case',
    },
  },
  {
    id: 'oneplus-buds-3',
    name: 'OnePlus Buds 3',
    tagline: 'Immersive Sound',
    category: 'audio',
    price: '$79.99',
    image: '/generated/oneplus-buds-3.jpg',
    specs: {
      battery: '44 hours with case',
    },
  },
  {
    id: 'nord-buds-2',
    name: 'Nord Buds 2',
    tagline: 'Accessible Excellence',
    category: 'audio',
    price: '$49.99',
    image: '/generated/nord-buds-2.jpg',
    specs: {
      battery: '36 hours with case',
    },
  },
];

export const getProductById = (id: string) => products.find(p => p.id === id);
export const getProductsByCategory = (category: Product['category']) => 
  products.filter(p => p.category === category);
