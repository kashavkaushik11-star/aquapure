export type ProductCategory = 
  | '250ml' 
  | '500ml' 
  | '1L' 
  | '2L' 
  | '20L Jar' 
  | 'Bulk Order' 
  | 'Subscription' 
  | 'Offers';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  packDetails: string; // e.g. "Pack of 6", "With Cap"
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  description: string;
  badge?: string;
  volumeMl: number;
  imageType: 'bottle_250' | 'bottle_500' | 'bottle_1000' | 'bottle_2000' | 'jar_20000' | 'bulk';
  imageUrl?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Order Confirmed' | 'Packed' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  packDetails: string;
  price: number;
  quantity: number;
  volumeMl: number;
}

export interface Order {
  id: string; // e.g., AQ1025
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: OrderItem[];
  subTotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  status: OrderStatus;
  paymentMethod: 'Cash on Delivery' | 'UPI / Google Pay' | 'Credit / Debit Card' | 'Net Banking';
  paymentStatus: 'Pending' | 'Paid';
  deliveryOption: 'Express Delivery (2-4 Hours)' | 'Free Delivery (Above ₹200)';
  deliveryPartnerId?: string;
  createdAt: string; // e.g. "10 May, 09:30 AM"
  estimatedDeliveryTime?: string;
  distanceKm?: number;
}

export interface DeliveryBoy {
  id: string;
  name: string;
  phone: string;
  status: 'Active' | 'On Delivery' | 'Offline';
  rating: number;
  vehicleNumber: string;
  completedOrdersCount: number;
  activeOrderId?: string;
  photoUrl?: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  addresses: { id: string; label: string; fullAddress: string; isDefault: boolean }[];
  totalOrders: number;
  totalSpent: number;
  joinedDate: string;
}

export interface Coupon {
  code: string;
  discountType: 'flat' | 'percentage';
  discountValue: number;
  minOrderValue: number;
  description: string;
  active: boolean;
}

export interface PushNotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'order' | 'offer' | 'announcement';
}

export interface AdminAnalytics {
  totalOrders: number;
  todaysOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  todaysSales: number;
  totalCustomers: number;
  totalRevenue: number;
  weeklyOrders: { day: string; count: number; sales: number }[];
  topProducts: { name: string; soldCount: number }[];
}
