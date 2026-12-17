import mongoose, { Schema, Model } from "mongoose";

const ReviewSchema = new Schema({
  id: String,
  userName: String,
  rating: Number,
  comment: String,
  date: String,
  approved: { type: Boolean, default: true },
});

const ProductSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String, enum: ["flower", "bouquet", "arrangement"], default: "bouquet" },
    category: { type: String, required: true },
    bouquetCategory: String,
    price: { type: Number, required: true },
    discountPrice: Number,
    badge: String,
    description: String,
    shortDescription: String,
    images: [String],
    colors: [String],
    occasions: [String],
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 25 },
    inStock: { type: Boolean, default: true },
    isBestSeller: Boolean,
    isFeatured: Boolean,
    isSeasonal: Boolean,
    specifications: {
      stemCount: String,
      stemLength: String,
      vaseLife: String,
      fragrance: String,
      origin: String,
      careTip: String,
    },
    reviews: [ReviewSchema],
  },
  { timestamps: true }
);

const CategorySchema = new Schema({
  id: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  image: String,
  featured: Boolean,
});

const UserSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    phone: String,
    role: { type: String, enum: ["customer", "admin"], default: "customer" },
    addresses: [
      {
        id: String,
        label: String,
        fullName: String,
        phone: String,
        street: String,
        city: String,
        state: String,
        pincode: String,
        isDefault: Boolean,
      },
    ],
    wishlist: [String],
  },
  { timestamps: true }
);

const OrderSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    orderNumber: { type: String, required: true, unique: true },
    userId: String,
    customerName: String,
    customerEmail: String,
    customerPhone: String,
    shippingAddress: {
      street: String,
      city: String,
      state: String,
      pincode: String,
    },
    items: [Schema.Types.Mixed],
    subtotal: Number,
    deliveryCharge: Number,
    discount: Number,
    couponCode: String,
    total: Number,
    paymentMethod: { type: String, enum: ["razorpay", "cod"] },
    paymentStatus: { type: String, enum: ["Paid", "Pending", "Failed"], default: "Pending" },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    orderStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "Preparing Bouquet", "Out for Delivery", "Delivered", "Cancelled"],
      default: "Confirmed",
    },
    deliveryDate: String,
    giftMessage: String,
  },
  { timestamps: true }
);

const CouponSchema = new Schema({
  id: { type: String, required: true, unique: true },
  code: { type: String, required: true, unique: true },
  discountType: { type: String, enum: ["percentage", "fixed"] },
  discountValue: Number,
  minOrder: Number,
  active: Boolean,
  description: String,
  expiresAt: String,
});

const BannerSchema = new Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  subtitle: String,
  ctaText: String,
  ctaLink: String,
  image: String,
  placement: { type: String, enum: ["hero", "announcement", "promo"] },
  active: Boolean,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ProductModel: Model<any> =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CategoryModel: Model<any> =
  mongoose.models.Category || mongoose.model("Category", CategorySchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const UserModel: Model<any> =
  mongoose.models.User || mongoose.model("User", UserSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const OrderModel: Model<any> =
  mongoose.models.Order || mongoose.model("Order", OrderSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CouponModel: Model<any> =
  mongoose.models.Coupon || mongoose.model("Coupon", CouponSchema);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const BannerModel: Model<any> =
  mongoose.models.Banner || mongoose.model("Banner", BannerSchema);
