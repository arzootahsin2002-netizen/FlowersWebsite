"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  BarChart3,
  Boxes,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  MessageSquare,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Users,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  Banner,
  Category,
  Coupon,
  Order,
  OrderStatus,
  Product,
  ProductReview,
} from "@/lib/types";

interface SafeUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  createdAt: string;
}

interface AdminData {
  stats: {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    totalCustomers: number;
    lowStockCount: number;
  };
  products: Product[];
  categories: Category[];
  orders: Order[];
  users: SafeUser[];
  coupons: Coupon[];
  banners: Banner[];
  reviews: ProductReview[];
}

type AdminTab =
  | "overview"
  | "products"
  | "categories"
  | "bouquets"
  | "inventory"
  | "orders"
  | "customers"
  | "coupons"
  | "reviews"
  | "reports"
  | "banners";

const TABS: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: ShoppingBag },
  { id: "categories", label: "Categories", icon: FolderTree },
  { id: "bouquets", label: "Bouquets", icon: Sparkles },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "orders", label: "Orders", icon: Package },
  { id: "customers", label: "Customers", icon: Users },
  { id: "coupons", label: "Coupons", icon: Tag },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
  { id: "reports", label: "Sales Reports", icon: BarChart3 },
  { id: "banners", label: "Banners", icon: ImageIcon },
];

export default function AdminDashboardPage() {
  const { user, setUser, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);

  // Admin login state
  const [email, setEmail] = useState("admin@deflora.in");
  const [password, setPassword] = useState("Admin@2026");

  // New Product form
  const [prodName, setProdName] = useState("");
  const [prodType, setProdType] = useState<"flower" | "bouquet" | "arrangement">("bouquet");
  const [prodCat, setProdCat] = useState("Roses");
  const [prodBouquetCat, setProdBouquetCat] = useState("Romantic Rose Bouquets");
  const [prodPrice, setProdPrice] = useState("2499");
  const [prodStock, setProdStock] = useState("25");
  const [prodImage, setProdImage] = useState(
    "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80"
  );
  const [prodDesc, setProdDesc] = useState("");

  // New Category form
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  // New Coupon form
  const [coupCode, setCoupCode] = useState("");
  const [coupType, setCoupType] = useState<"percentage" | "fixed">("percentage");
  const [coupVal, setCoupVal] = useState("15");
  const [coupMin, setCoupMin] = useState("1500");

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/overview", { cache: "no-store" });
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (user?.role === "admin") {
      loadAdminData();
    } else {
      setLoading(false);
    }
  }, [user, loadAdminData]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (res.ok && json.user?.role === "admin") {
      setUser(json.user);
      showToast("Signed in to De Flora Admin");
    } else {
      showToast(json.error || "Admin credentials required", "error");
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: prodName,
        type: prodType,
        category: prodCat,
        bouquetCategory: prodType === "bouquet" ? prodBouquetCat : undefined,
        price: Number(prodPrice),
        stock: Number(prodStock),
        images: [prodImage],
        shortDescription: prodDesc,
      }),
    });
    if (res.ok) {
      setProdName("");
      setProdDesc("");
      showToast("Product added to boutique");
      loadAdminData();
    }
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Product removed");
      loadAdminData();
    }
  };

  const handleUpdateStock = async (id: string, stock: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock }),
    });
    if (res.ok) {
      showToast("Inventory updated");
      loadAdminData();
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: catName, description: catDesc }),
    });
    if (res.ok) {
      setCatName("");
      setCatDesc("");
      showToast("Category created");
      loadAdminData();
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const res = await fetch(`/api/categories?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Category deleted");
      loadAdminData();
    }
  };

  const handleOrderStatus = async (id: string, orderStatus: OrderStatus) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderStatus }),
    });
    if (res.ok) {
      showToast(`Order updated to ${orderStatus}`);
      loadAdminData();
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: coupCode,
        discountType: coupType,
        discountValue: Number(coupVal),
        minOrder: Number(coupMin),
        description:
          coupType === "percentage"
            ? `${coupVal}% off orders above ₹${coupMin}`
            : `₹${coupVal} off orders above ₹${coupMin}`,
      }),
    });
    if (res.ok) {
      setCoupCode("");
      showToast("Coupon created");
      loadAdminData();
    }
  };

  const handleDeleteCoupon = async (id: string) => {
    const res = await fetch(`/api/coupons?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Coupon deleted");
      loadAdminData();
    }
  };

  const handleToggleReview = async (
    productId: string,
    reviewId: string,
    approved: boolean
  ) => {
    const res = await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "review", productId, reviewId, approved }),
    });
    if (res.ok) {
      showToast(approved ? "Review approved" : "Review hidden");
      loadAdminData();
    }
  };

  const handleBannerUpdate = async (id: string, title: string, subtitle: string) => {
    const res = await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "banner", id, data: { title, subtitle } }),
    });
    if (res.ok) {
      showToast("Banner updated");
      loadAdminData();
    }
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <form
          onSubmit={handleAdminLogin}
          className="bg-white rounded-[2rem] border border-[#E4DBD0] p-8 space-y-5 luxury-shadow"
        >
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
              Boutique Management
            </p>
            <h1 className="font-serif text-3xl font-semibold text-[#2D221D] mt-1">
              Admin Sign In
            </h1>
          </div>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
          />
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
          >
            Enter Admin Dashboard
          </button>
          <p className="text-[11px] text-center text-[#8A7970]">
            Pre-filled with demo admin credentials (admin@deflora.in / Admin@2026)
          </p>
        </form>
      </div>
    );
  }

  if (loading || !data) {
    return <div className="max-w-7xl mx-auto p-16 text-center">Loading dashboard...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4DBD0] mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            De Flora Studio
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D221D]">
            Admin Dashboard
          </h1>
        </div>
        <span className="px-4 py-1.5 rounded-full bg-[#F3EDE4] text-xs font-medium text-[#2D221D]">
          Signed in as {user.name}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto pb-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                  activeTab === t.id
                    ? "bg-[#2D221D] text-[#FAF7F2]"
                    : "bg-white border border-[#E4DBD0] text-[#5C4B43] hover:bg-[#F3EDE4]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-5 luxury-shadow">
                  <p className="text-xs text-[#8A7970]">Total Revenue</p>
                  <p className="font-serif text-2xl font-semibold text-[#2D221D] mt-1">
                    ₹{data.stats.totalRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-5 luxury-shadow">
                  <p className="text-xs text-[#8A7970]">Total Orders</p>
                  <p className="font-serif text-2xl font-semibold text-[#2D221D] mt-1">
                    {data.stats.totalOrders}
                  </p>
                </div>
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-5 luxury-shadow">
                  <p className="text-xs text-[#8A7970]">Catalog Items</p>
                  <p className="font-serif text-2xl font-semibold text-[#2D221D] mt-1">
                    {data.stats.totalProducts}
                  </p>
                </div>
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-5 luxury-shadow">
                  <p className="text-xs text-[#8A7970]">Low Stock Alerts</p>
                  <p className="font-serif text-2xl font-semibold text-[#C98F88] mt-1">
                    {data.stats.lowStockCount}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 luxury-shadow">
                <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-4">
                  Recent Orders
                </h2>
                <div className="space-y-3">
                  {data.orders.slice(0, 5).map((o) => (
                    <div
                      key={o.id}
                      className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#FAF7F2] text-sm"
                    >
                      <div>
                        <span className="font-semibold text-[#2D221D]">
                          {o.orderNumber}
                        </span>{" "}
                        · {o.customerName}
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-[#E8C5C0]/40 text-[#2D221D]">
                          {o.orderStatus}
                        </span>
                        <span className="font-semibold">
                          ₹{o.total.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS & BOUQUETS */}
          {(activeTab === "products" || activeTab === "bouquets") && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateProduct}
                className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow"
              >
                <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                  {activeTab === "bouquets"
                    ? "Add Signature Bouquet"
                    : "Add New Floral Product"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="Product Name"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <select
                    value={prodType}
                    onChange={(e) =>
                      setProdType(e.target.value as "flower" | "bouquet" | "arrangement")
                    }
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  >
                    <option value="bouquet">Bouquet</option>
                    <option value="flower">Individual Flowers</option>
                    <option value="arrangement">Luxury Arrangement</option>
                  </select>
                  <select
                    value={prodCat}
                    onChange={(e) => setProdCat(e.target.value)}
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  >
                    {data.categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    placeholder="Price (INR)"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    placeholder="Stock Quantity"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="url"
                    value={prodImage}
                    onChange={(e) => setProdImage(e.target.value)}
                    placeholder="Cloudinary / Image URL"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                </div>
                {prodType === "bouquet" && (
                  <input
                    type="text"
                    value={prodBouquetCat}
                    onChange={(e) => setProdBouquetCat(e.target.value)}
                    placeholder="Bouquet Collection (e.g., Romantic Rose Bouquets)"
                    className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                )}
                <input
                  type="text"
                  required
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Short editorial description"
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Product
                </button>
              </form>

              <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 luxury-shadow space-y-3">
                <h3 className="font-serif text-xl font-semibold text-[#2D221D]">
                  {activeTab === "bouquets" ? "Bouquet Catalog" : "All Products"}
                </h3>
                {data.products
                  .filter((p) =>
                    activeTab === "bouquets" ? p.type === "bouquet" : true
                  )
                  .map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-[#FAF7F2]"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-14 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-semibold text-sm text-[#2D221D]">{p.name}</p>
                          <p className="text-xs text-[#8A7970]">
                            {p.category} · ₹{p.price.toLocaleString("en-IN")} · Stock:{" "}
                            {p.stock}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id)}
                        className="p-2 text-[#8A7970] hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {activeTab === "categories" && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateCategory}
                className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow"
              >
                <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                  Add Flower Category
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="Category Name"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="Description"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium"
                >
                  Create Category
                </button>
              </form>

              <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow">
                {data.categories.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF7F2]"
                  >
                    <div>
                      <p className="font-semibold text-sm text-[#2D221D]">{c.name}</p>
                      <p className="text-xs text-[#5C4B43]">{c.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(c.id)}
                      className="p-2 text-[#8A7970] hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INVENTORY */}
          {activeTab === "inventory" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-2">
                Inventory Management
              </h2>
              {data.products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF7F2]"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#2D221D]">{p.name}</p>
                    <p className="text-xs text-[#8A7970]">{p.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full ${
                        p.stock <= 15
                          ? "bg-[#E8C5C0]/60 text-[#2D221D]"
                          : "bg-[#7D937C]/15 text-[#5C715B]"
                      }`}
                    >
                      {p.stock <= 15 ? "Low Stock" : "Healthy"}
                    </span>
                    <input
                      type="number"
                      defaultValue={p.stock}
                      onBlur={(e) => handleUpdateStock(p.id, Number(e.target.value))}
                      className="w-20 rounded-xl border border-[#E4DBD0] bg-white px-3 py-1.5 text-sm text-center"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Order Management
              </h2>
              {data.orders.map((o) => (
                <div
                  key={o.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#2D221D]">
                      {o.orderNumber} — {o.customerName}
                    </p>
                    <p className="text-xs text-[#8A7970]">
                      {o.shippingAddress.city} · {o.paymentMethod.toUpperCase()} (
                      {o.paymentStatus}) · ₹{o.total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <select
                    value={o.orderStatus}
                    onChange={(e) =>
                      handleOrderStatus(o.id, e.target.value as OrderStatus)
                    }
                    className="rounded-xl border border-[#E4DBD0] bg-white px-3 py-2 text-xs font-medium"
                  >
                    {[
                      "Pending",
                      "Confirmed",
                      "Preparing Bouquet",
                      "Out for Delivery",
                      "Delivered",
                      "Cancelled",
                    ].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* CUSTOMERS */}
          {activeTab === "customers" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Customer Directory
              </h2>
              {data.users.map((u) => (
                <div
                  key={u.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] flex items-center justify-between text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#2D221D]">{u.name}</p>
                    <p className="text-xs text-[#8A7970]">
                      {u.email} · {u.phone || "No phone"}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E4DBD0] text-xs uppercase">
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* COUPONS */}
          {activeTab === "coupons" && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateCoupon}
                className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow"
              >
                <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                  Create Discount Coupon
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    value={coupCode}
                    onChange={(e) => setCoupCode(e.target.value)}
                    placeholder="Code (e.g. ROSE20)"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm uppercase"
                  />
                  <select
                    value={coupType}
                    onChange={(e) =>
                      setCoupType(e.target.value as "percentage" | "fixed")
                    }
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed (₹)</option>
                  </select>
                  <input
                    type="number"
                    required
                    value={coupVal}
                    onChange={(e) => setCoupVal(e.target.value)}
                    placeholder="Value"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    value={coupMin}
                    onChange={(e) => setCoupMin(e.target.value)}
                    placeholder="Min Order (₹)"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium"
                >
                  Save Coupon
                </button>
              </form>

              <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow">
                {data.coupons.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-2xl bg-[#FAF7F2] flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold text-sm text-[#2D221D]">{c.code}</p>
                      <p className="text-xs text-[#5C4B43]">{c.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCoupon(c.id)}
                      className="p-2 text-[#8A7970] hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS */}
          {activeTab === "reviews" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-3 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Review Moderation
              </h2>
              {data.reviews.map((r) => (
                <div
                  key={r.id}
                  className="p-4 rounded-2xl bg-[#FAF7F2] flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#2D221D]">
                      {r.userName} · {r.rating}★ on {r.productName}
                    </p>
                    <p className="text-xs text-[#5C4B43] mt-0.5">{r.comment}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleToggleReview(r.productId || "", r.id, !r.approved)
                    }
                    className={`px-4 py-1.5 rounded-full text-xs font-medium ${
                      r.approved
                        ? "bg-[#7D937C] text-[#FAF7F2]"
                        : "bg-white border border-[#E4DBD0] text-[#2D221D]"
                    }`}
                  >
                    {r.approved ? "Approved (Click to Hide)" : "Hidden (Click to Approve)"}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* SALES REPORTS */}
          {activeTab === "reports" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-6 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Sales & Revenue Analytics
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Gross Sales</p>
                  <p className="font-serif text-3xl font-semibold text-[#2D221D]">
                    ₹{data.stats.totalRevenue.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Average Order Value</p>
                  <p className="font-serif text-3xl font-semibold text-[#2D221D]">
                    ₹
                    {data.stats.totalOrders > 0
                      ? Math.round(
                          data.stats.totalRevenue / data.stats.totalOrders
                        ).toLocaleString("en-IN")
                      : 0}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Fulfillment Rate</p>
                  <p className="font-serif text-3xl font-semibold text-[#7D937C]">
                    100%
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* BANNERS */}
          {activeTab === "banners" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Website Banner Management
              </h2>
              {data.banners.map((b) => (
                <BannerEditor key={b.id} banner={b} onSave={handleBannerUpdate} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BannerEditor({
  banner,
  onSave,
}: {
  banner: Banner;
  onSave: (id: string, title: string, subtitle: string) => void;
}) {
  const [title, setTitle] = useState(banner.title);
  const [subtitle, setSubtitle] = useState(banner.subtitle);

  return (
    <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0] space-y-3">
      <p className="text-xs uppercase tracking-wider font-semibold text-[#7D937C]">
        Placement: {banner.placement}
      </p>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-xl border border-[#E4DBD0] bg-white px-4 py-2 text-sm"
      />
      <input
        type="text"
        value={subtitle}
        onChange={(e) => setSubtitle(e.target.value)}
        className="w-full rounded-xl border border-[#E4DBD0] bg-white px-4 py-2 text-sm"
      />
      <button
        type="button"
        onClick={() => onSave(banner.id, title, subtitle)}
        className="px-5 py-2 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium"
      >
        Save Banner
      </button>
    </div>
  );
}
