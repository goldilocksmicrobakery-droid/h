export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR
  category: 'brownies' | 'cookies' | 'sourdough' | 'pies';
  image: string;
  rating: number;
  reviewsCount: number;
  features: string[];
  isSourdough?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PreOrderDetails {
  date: string; // YYYY-MM-DD
  type: 'pickup' | 'delivery';
  name: string;
  email: string;
  phone: string;
  address: string; // optional for pickup
  instructions: string;
  timeSlot: string; // e.g. "12:00 PM - 3:00 PM"
}

export interface Order {
  id: string;
  items: CartItem[];
  preorder: PreOrderDetails;
  total: number;
  date: string; // purchase date
  status: 'pending' | 'confirmed' | 'ready' | 'delivered';
}
