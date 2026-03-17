export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  available: boolean;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface ProductImage {
  id: string;
  src: string;
  alt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: ProductImage[];
  category: string;
  collectionHandle: string;
  tags: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  badge?: "new" | "sale" | "bestseller" | "limited";
  inventory: number;
  sku: string;
  vendor: string;
  featured: boolean;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: string;
  productCount: number;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  selectedOptions: Record<string, string>;
  handle: string;
}

export interface WishlistItem {
  productId: string;
  addedAt: string;
}

export interface Address {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: Address;
}

export interface FilterState {
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  vendors: string[];
  sortBy: string;
  inStock: boolean;
}
