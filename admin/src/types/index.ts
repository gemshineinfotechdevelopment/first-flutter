export type AdminTab =
  | 'dashboard'
  | 'orders'
  | 'restaurants'
  | 'dishes'
  | 'categories'
  | 'contacts';

export interface Category {
  id: string;
  title: string;
  imageUrl: string;
}

export interface Restaurant {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  cuisine: string;
  deliveryInfo: string;
  discountTag?: string;
  distance: string;
  isPromoted: boolean;
}

export interface FoodItem {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  rating: number;
  badgeLabel?: string;
  category: string;
  restaurantName: string;
  description: string;
  isVeg: boolean;
  isTrending: boolean;
  isRecommended: boolean;
  isSpecial: boolean;
  prepTime: string;
}

export type OrderStatus =
  | 'Pending'
  | 'Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled';

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  restaurantName: string;
  itemsSummary: string;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'Resolved';
  createdAt: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  activeOrders: number;
  totalRestaurants: number;
  totalDishes: number;
  totalCategories: number;
  openInquiries: number;
  recentOrders: OrderRecord[];
}
