export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: SportCategory;
  brand: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  sizes?: string[];
  colors?: string[];
  tags?: string[];
}

export type SportCategory = 
  | 'Running'
  | 'Football'
  | 'Basketball'
  | 'Tennis'
  | 'Gym'
  | 'Cycling'
  | 'Swimming'
  | 'Yoga'
  | 'Outdoor';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
}
