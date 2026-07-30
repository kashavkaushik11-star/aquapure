import React, { createContext, useContext, useState } from 'react';
import {
  Product,
  Order,
  CartItem,
  DeliveryBoy,
  CustomerUser,
  Coupon,
  PushNotificationItem,
  OrderStatus,
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_DELIVERY_BOYS,
  INITIAL_CUSTOMERS,
  INITIAL_COUPONS,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';

export type AppMode = 'customer' | 'admin';

export type CustomerScreen =
  | 'splash'
  | 'login'
  | 'home'
  | 'product_details'
  | 'cart'
  | 'checkout'
  | 'order_tracking'
  | 'profile'
  | 'notifications';

export type AdminScreen =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'delivery_boys'
  | 'customers'
  | 'banners'
  | 'notifications'
  | 'reports'
  | 'settings';

interface AppContextType {
  // App Mode & Views
  appMode: AppMode;
  setAppMode: (mode: AppMode) => void;
  customerScreen: CustomerScreen;
  setCustomerScreen: (screen: CustomerScreen) => void;
  adminScreen: AdminScreen;
  setAdminScreen: (screen: AdminScreen) => void;
  isPhoneFramed: boolean;
  setIsPhoneFramed: React.Dispatch<React.SetStateAction<boolean>>;

  // Customer Data & Actions
  user: CustomerUser;
  isLoggedIn: boolean;
  loginWithOTP: (phone: string, otp: string) => boolean;
  logout: () => void;
  
  // Products
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Checkout & Orders
  orders: Order[];
  activeTrackingOrderId: string | null;
  setActiveTrackingOrderId: (id: string | null) => void;
  placeOrder: (
    address: string,
    paymentMethod: 'Cash on Delivery' | 'UPI / Google Pay' | 'Credit / Debit Card' | 'Net Banking',
    deliveryOption: 'Express Delivery (2-4 Hours)' | 'Free Delivery (Above ₹200)'
  ) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus, deliveryPartnerId?: string) => void;

  // Delivery Boys
  deliveryBoys: DeliveryBoy[];
  assignDeliveryBoy: (orderId: string, deliveryBoyId: string) => void;
  addDeliveryBoy: (boy: Omit<DeliveryBoy, 'id' | 'completedOrdersCount'>) => void;

  // Notifications
  notifications: PushNotificationItem[];
  markNotificationAsRead: (id: string) => void;
  sendBroadcastNotification: (title: string, message: string, type: 'order' | 'offer' | 'announcement') => void;

  // Customers
  customers: CustomerUser[];

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [appMode, setAppMode] = useState<AppMode>('customer');
  const [customerScreen, setCustomerScreen] = useState<CustomerScreen>('home');
  const [adminScreen, setAdminScreen] = useState<AdminScreen>('dashboard');
  const [isPhoneFramed, setIsPhoneFramed] = useState<boolean>(true);

  // User Auth State
  const [user, setUser] = useState<CustomerUser>(INITIAL_CUSTOMERS[0]);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  // Data States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(INITIAL_PRODUCTS[0]);
  const [cart, setCart] = useState<CartItem[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 1 },
    { product: INITIAL_PRODUCTS[1], quantity: 2 },
    { product: INITIAL_PRODUCTS[2], quantity: 1 },
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(INITIAL_COUPONS[0]);

  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState<string | null>('AQ1025');

  const [deliveryBoys, setDeliveryBoys] = useState<DeliveryBoy[]>(INITIAL_DELIVERY_BOYS);
  const [customers] = useState<CustomerUser[]>(INITIAL_CUSTOMERS);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [notifications, setNotifications] = useState<PushNotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Auth Action
  const loginWithOTP = (phone: string, _otp: string) => {
    setIsLoggedIn(true);
    setUser((prev) => ({ ...prev, phone }));
    setCustomerScreen('home');
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCustomerScreen('login');
  };

  // Cart Actions
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find(
      (c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active
    );
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    const subTotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    if (subTotal < found.minOrderValue) {
      return {
        success: false,
        message: `Minimum order value for ${found.code} is ₹${found.minOrderValue}.`,
      };
    }

    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  // Order Actions
  const placeOrder = (
    address: string,
    paymentMethod: 'Cash on Delivery' | 'UPI / Google Pay' | 'Credit / Debit Card' | 'Net Banking',
    deliveryOption: 'Express Delivery (2-4 Hours)' | 'Free Delivery (Above ₹200)'
  ) => {
    const subTotal = cart.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const deliveryFee =
      deliveryOption === 'Express Delivery (2-4 Hours)'
        ? 20
        : subTotal >= 200
        ? 0
        : 20;

    let discount = 0;
    if (appliedCoupon) {
      discount =
        appliedCoupon.discountType === 'flat'
          ? appliedCoupon.discountValue
          : Math.round((subTotal * appliedCoupon.discountValue) / 100);
    }

    const totalAmount = Math.max(0, subTotal + deliveryFee - discount);

    const newOrderNumber = Math.floor(1026 + orders.length);
    const newOrderId = `AQ${newOrderNumber}`;

    const newOrder: Order = {
      id: newOrderId,
      customerName: user.name,
      customerPhone: user.phone,
      deliveryAddress: address,
      items: cart.map((c) => ({
        productId: c.product.id,
        productName: c.product.name,
        packDetails: c.product.packDetails,
        price: c.product.price,
        quantity: c.quantity,
        volumeMl: c.product.volumeMl,
      })),
      subTotal,
      deliveryFee,
      discount,
      totalAmount,
      status: 'Order Confirmed',
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid',
      deliveryOption,
      deliveryPartnerId: 'db-1',
      createdAt: 'Just now',
      estimatedDeliveryTime: 'In 30 Mins',
      distanceKm: 2.5,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackingOrderId(newOrderId);
    clearCart();

    // Auto add notification
    const newNotif: PushNotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Order #${newOrderId} Confirmed! 🌊`,
      message: `Your order of ₹${totalAmount} is confirmed and packed. Delivery partner assigned soon.`,
      timestamp: 'Just now',
      read: false,
      type: 'order',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return newOrder;
  };

  const updateOrderStatus = (
    orderId: string,
    status: OrderStatus,
    deliveryPartnerId?: string
  ) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return {
            ...ord,
            status,
            deliveryPartnerId: deliveryPartnerId || ord.deliveryPartnerId,
          };
        }
        return ord;
      })
    );

    // Notify customer
    const notif: PushNotificationItem = {
      id: `notif-${Date.now()}`,
      title: `Order #${orderId} ${status}!`,
      message: `Status updated to ${status}. Thank you for choosing Aquapure.`,
      timestamp: 'Just now',
      read: false,
      type: 'order',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  // Product Actions
  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const id = `prod-${Date.now()}`;
    const newProd: Product = { ...newProdData, id };
    setProducts((prev) => [newProd, ...prev]);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const updatedProd = { ...p, ...updated };
          if (selectedProduct?.id === id) {
            setSelectedProduct(updatedProd);
          }
          return updatedProd;
        }
        return p;
      })
    );

    // Also update any items in cart matching this product
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === id
          ? { ...item, product: { ...item.product, ...updated } }
          : item
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Delivery Boy Actions
  const assignDeliveryBoy = (orderId: string, deliveryBoyId: string) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? { ...ord, deliveryPartnerId: deliveryBoyId, status: 'Out for Delivery' }
          : ord
      )
    );

    setDeliveryBoys((prev) =>
      prev.map((db) =>
        db.id === deliveryBoyId
          ? { ...db, status: 'On Delivery', activeOrderId: orderId }
          : db
      )
    );
  };

  const addDeliveryBoy = (boy: Omit<DeliveryBoy, 'id' | 'completedOrdersCount'>) => {
    const newBoy: DeliveryBoy = {
      ...boy,
      id: `db-${Date.now()}`,
      completedOrdersCount: 0,
    };
    setDeliveryBoys((prev) => [...prev, newBoy]);
  };

  // Notifications Actions
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const sendBroadcastNotification = (
    title: string,
    message: string,
    type: 'order' | 'offer' | 'announcement'
  ) => {
    const newNotif: PushNotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      timestamp: 'Just now',
      read: false,
      type,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const addCoupon = (newCoupon: Coupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        appMode,
        setAppMode,
        customerScreen,
        setCustomerScreen,
        adminScreen,
        setAdminScreen,
        isPhoneFramed,
        setIsPhoneFramed,
        user,
        isLoggedIn,
        loginWithOTP,
        logout,
        products,
        selectedProduct,
        setSelectedProduct,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        orders,
        activeTrackingOrderId,
        setActiveTrackingOrderId,
        placeOrder,
        updateOrderStatus,
        deliveryBoys,
        assignDeliveryBoy,
        addDeliveryBoy,
        notifications,
        markNotificationAsRead,
        sendBroadcastNotification,
        customers,
        coupons,
        addCoupon,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
