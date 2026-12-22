export type Language = 'en' | 'ar';

export type Currency = 'USD' | 'EGP' | 'SAR' | 'EUR';

export type Category = 'Shoes' | 'Hoodies' | 'Accessories';

export type FilterCategory = 'All' | Category | 'Saved';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface Colorway {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Category;
  subcategory: string;
  price: number;
  tag?: 'Limited Run' | 'New Release' | 'Restocked';
  featured?: boolean;
  image: string;
  imageAlt: string;
  description: string;
  materials: string[];
  colorways: Colorway[];
  sizes: string[];
  fitNote: string;
}

export interface CartItem {
  key: string; // productId + size + colorway
  productId: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  size: string;
  colorway: string;
  quantity: number;
}

export interface AppliedPromo {
  code: string;
  percentOff: number;
}

export interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  subtotal: number;
  discount: number;
  promoCode?: string;
  shipping: number;
  total: number;
  itemCount: number;
  currency: Currency;
}
