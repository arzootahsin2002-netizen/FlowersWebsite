export type ProductType = "flower" | "bouquet" | "arrangement";

export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
  productId?: string;
  productName?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  type: ProductType;
  category: string;
  bouquetCategory?: string;
  price: number;
  discountPrice?: number;
  badge?: string;
  description: string;
  shortDescription: string;
  images: string[];
  colors: string[];
  occasions: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  isSeasonal?: boolean;
  specifications: {
    stemCount?: string;
    stemLength?: string;
    vaseLife?: string;
    fragrance?: string;
    origin?: string;
    careTip?: string;
  };
  reviews: ProductReview[];
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount?: number;
  featured?: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrder: number;
  active: boolean;
  description: string;
  expiresAt: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  placement: "hero" | "announcement" | "promo";
  active: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  role: "customer" | "admin";
  addresses: Address[];
  wishlist: string[];
  createdAt: string;
}

export interface CustomBouquetDetails {
  flowerType: string;
  color: string;
  stemCount: number;
  wrapping: string;
  ribbon: string;
  decorativeElement: string;
  messageCard: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  deliveryDate?: string;
  isCustom?: boolean;
  customDetails?: CustomBouquetDetails;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  deliveryDate?: string;
  isCustom?: boolean;
  customDetails?: CustomBouquetDetails;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Preparing Bouquet"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: "razorpay" | "cod";
  paymentStatus: "Paid" | "Pending" | "Failed";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  orderStatus: OrderStatus;
  deliveryDate?: string;
  giftMessage?: string;
  createdAt: string;
}
