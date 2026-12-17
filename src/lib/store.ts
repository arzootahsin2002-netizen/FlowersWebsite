import { connectDB, isMongoConfigured } from "./db";
import {
  BannerModel,
  CategoryModel,
  CouponModel,
  OrderModel,
  ProductModel,
  UserModel,
} from "./models";
import {
  SEED_BANNERS,
  SEED_CATEGORIES,
  SEED_COUPONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_USERS,
} from "./seed-data";
import { Banner, Category, Coupon, Order, Product, ProductReview, User } from "./types";

interface MemoryStore {
  products: Product[];
  categories: Category[];
  coupons: Coupon[];
  banners: Banner[];
  users: User[];
  orders: Order[];
  seededMongo: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var atelierMemoryStore: MemoryStore | undefined;
}

function getMemoryStore(): MemoryStore {
  if (!global.atelierMemoryStore) {
    global.atelierMemoryStore = {
      products: structuredClone(SEED_PRODUCTS),
      categories: structuredClone(SEED_CATEGORIES),
      coupons: structuredClone(SEED_COUPONS),
      banners: structuredClone(SEED_BANNERS),
      users: structuredClone(SEED_USERS),
      orders: structuredClone(SEED_ORDERS),
      seededMongo: false,
    };
  }
  return global.atelierMemoryStore;
}

async function ensureMongoSeeded(): Promise<boolean> {
  if (!isMongoConfigured()) return false;
  const conn = await connectDB();
  if (!conn) return false;

  const mem = getMemoryStore();
  if (!mem.seededMongo) {
    const count = await ProductModel.countDocuments();
    if (count === 0) {
      await ProductModel.insertMany(SEED_PRODUCTS);
      await CategoryModel.insertMany(SEED_CATEGORIES);
      await CouponModel.insertMany(SEED_COUPONS);
      await BannerModel.insertMany(SEED_BANNERS);
      await UserModel.insertMany(SEED_USERS);
      await OrderModel.insertMany(SEED_ORDERS);
    }
    mem.seededMongo = true;
  }
  return true;
}

// Products
export async function getProducts(): Promise<Product[]> {
  if (await ensureMongoSeeded()) {
    const docs = await ProductModel.find().sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({ ...d, id: d.id, _id: undefined })) as unknown as Product[];
  }
  return getMemoryStore().products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (await ensureMongoSeeded()) {
    const doc = await ProductModel.findOne({ slug }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as Product) : null;
  }
  return getMemoryStore().products.find((p) => p.slug === slug || p.id === slug) || null;
}

export async function createProduct(product: Product): Promise<Product> {
  if (await ensureMongoSeeded()) {
    await ProductModel.create(product);
    return product;
  }
  getMemoryStore().products.unshift(product);
  return product;
}

export async function updateProduct(id: string, data: Partial<Product>): Promise<Product | null> {
  if (await ensureMongoSeeded()) {
    const doc = await ProductModel.findOneAndUpdate({ id }, data, { new: true }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as Product) : null;
  }
  const store = getMemoryStore();
  const idx = store.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  store.products[idx] = { ...store.products[idx], ...data };
  return store.products[idx];
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (await ensureMongoSeeded()) {
    const res = await ProductModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = getMemoryStore();
  const before = store.products.length;
  store.products = store.products.filter((p) => p.id !== id);
  return store.products.length < before;
}

export async function addProductReview(productId: string, review: ProductReview): Promise<Product | null> {
  if (await ensureMongoSeeded()) {
    const doc = await ProductModel.findOne({ id: productId });
    if (!doc) return null;
    doc.reviews.unshift(review);
    const approved = doc.reviews.filter((r: ProductReview) => r.approved);
    doc.reviewCount = approved.length;
    doc.rating =
      approved.length > 0
        ? Number((approved.reduce((s: number, r: ProductReview) => s + r.rating, 0) / approved.length).toFixed(1))
        : 5;
    await doc.save();
    return doc.toObject() as unknown as Product;
  }
  const store = getMemoryStore();
  const prod = store.products.find((p) => p.id === productId);
  if (!prod) return null;
  prod.reviews.unshift(review);
  const approved = prod.reviews.filter((r) => r.approved);
  prod.reviewCount = approved.length;
  prod.rating =
    approved.length > 0
      ? Number((approved.reduce((s, r) => s + r.rating, 0) / approved.length).toFixed(1))
      : 5;
  return prod;
}

// Categories
export async function getCategories(): Promise<Category[]> {
  if (await ensureMongoSeeded()) {
    const docs = await CategoryModel.find().lean();
    return docs.map((d) => ({ ...d, _id: undefined })) as unknown as Category[];
  }
  return getMemoryStore().categories;
}

export async function createCategory(cat: Category): Promise<Category> {
  if (await ensureMongoSeeded()) {
    await CategoryModel.create(cat);
    return cat;
  }
  getMemoryStore().categories.push(cat);
  return cat;
}

export async function deleteCategory(id: string): Promise<boolean> {
  if (await ensureMongoSeeded()) {
    const res = await CategoryModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = getMemoryStore();
  const before = store.categories.length;
  store.categories = store.categories.filter((c) => c.id !== id);
  return store.categories.length < before;
}

// Users
export async function findUserByEmail(email: string): Promise<User | null> {
  const normalized = email.trim().toLowerCase();
  if (await ensureMongoSeeded()) {
    const doc = await UserModel.findOne({ email: normalized }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as User) : null;
  }
  return getMemoryStore().users.find((u) => u.email.toLowerCase() === normalized) || null;
}

export async function findUserById(id: string): Promise<User | null> {
  if (await ensureMongoSeeded()) {
    const doc = await UserModel.findOne({ id }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as User) : null;
  }
  return getMemoryStore().users.find((u) => u.id === id) || null;
}

export async function getUsers(): Promise<User[]> {
  if (await ensureMongoSeeded()) {
    const docs = await UserModel.find().lean();
    return docs.map((d) => ({ ...d, _id: undefined })) as unknown as User[];
  }
  return getMemoryStore().users;
}

export async function createUser(user: User): Promise<User> {
  if (await ensureMongoSeeded()) {
    await UserModel.create(user);
    return user;
  }
  getMemoryStore().users.push(user);
  return user;
}

export async function updateUser(id: string, data: Partial<User>): Promise<User | null> {
  if (await ensureMongoSeeded()) {
    const doc = await UserModel.findOneAndUpdate({ id }, data, { new: true }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as User) : null;
  }
  const store = getMemoryStore();
  const idx = store.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  store.users[idx] = { ...store.users[idx], ...data };
  return store.users[idx];
}

// Orders
export async function getOrders(userId?: string): Promise<Order[]> {
  if (await ensureMongoSeeded()) {
    const query = userId ? { userId } : {};
    const docs = await OrderModel.find(query).sort({ createdAt: -1 }).lean();
    return docs.map((d) => ({ ...d, _id: undefined })) as unknown as Order[];
  }
  const orders = getMemoryStore().orders;
  return userId ? orders.filter((o) => o.userId === userId) : orders;
}

export async function getOrderById(idOrNumber: string): Promise<Order | null> {
  if (await ensureMongoSeeded()) {
    const doc = await OrderModel.findOne({
      $or: [{ id: idOrNumber }, { orderNumber: idOrNumber }],
    }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as Order) : null;
  }
  return (
    getMemoryStore().orders.find(
      (o) => o.id === idOrNumber || o.orderNumber === idOrNumber
    ) || null
  );
}

export async function createOrder(order: Order): Promise<Order> {
  if (await ensureMongoSeeded()) {
    await OrderModel.create(order);
    return order;
  }
  getMemoryStore().orders.unshift(order);
  return order;
}

export async function updateOrder(id: string, data: Partial<Order>): Promise<Order | null> {
  if (await ensureMongoSeeded()) {
    const doc = await OrderModel.findOneAndUpdate({ id }, data, { new: true }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as Order) : null;
  }
  const store = getMemoryStore();
  const idx = store.orders.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  store.orders[idx] = { ...store.orders[idx], ...data };
  return store.orders[idx];
}

// Coupons
export async function getCoupons(): Promise<Coupon[]> {
  if (await ensureMongoSeeded()) {
    const docs = await CouponModel.find().lean();
    return docs.map((d) => ({ ...d, _id: undefined })) as unknown as Coupon[];
  }
  return getMemoryStore().coupons;
}

export async function createCoupon(coupon: Coupon): Promise<Coupon> {
  if (await ensureMongoSeeded()) {
    await CouponModel.create(coupon);
    return coupon;
  }
  getMemoryStore().coupons.push(coupon);
  return coupon;
}

export async function deleteCoupon(id: string): Promise<boolean> {
  if (await ensureMongoSeeded()) {
    const res = await CouponModel.deleteOne({ id });
    return res.deletedCount > 0;
  }
  const store = getMemoryStore();
  const before = store.coupons.length;
  store.coupons = store.coupons.filter((c) => c.id !== id);
  return store.coupons.length < before;
}

// Banners
export async function getBanners(): Promise<Banner[]> {
  if (await ensureMongoSeeded()) {
    const docs = await BannerModel.find().lean();
    return docs.map((d) => ({ ...d, _id: undefined })) as unknown as Banner[];
  }
  return getMemoryStore().banners;
}

export async function updateBanner(id: string, data: Partial<Banner>): Promise<Banner | null> {
  if (await ensureMongoSeeded()) {
    const doc = await BannerModel.findOneAndUpdate({ id }, data, { new: true }).lean();
    return doc ? ({ ...doc, _id: undefined } as unknown as Banner) : null;
  }
  const store = getMemoryStore();
  const idx = store.banners.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  store.banners[idx] = { ...store.banners[idx], ...data };
  return store.banners[idx];
}

export async function toggleReviewApproval(
  productId: string,
  reviewId: string,
  approved: boolean
): Promise<boolean> {
  if (await ensureMongoSeeded()) {
    const doc = await ProductModel.findOne({ id: productId });
    if (!doc) return false;
    const rev = doc.reviews.find((r: ProductReview) => r.id === reviewId);
    if (!rev) return false;
    rev.approved = approved;
    await doc.save();
    return true;
  }
  const prod = getMemoryStore().products.find((p) => p.id === productId);
  if (!prod) return false;
  const rev = prod.reviews.find((r) => r.id === reviewId);
  if (!rev) return false;
  rev.approved = approved;
  return true;
}
