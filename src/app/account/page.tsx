"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  User as UserIcon,
  Plus,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Address, Order, Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

function AccountContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, authLoading, setUser, logout, wishlist, showToast } = useStore();

  const [tab, setTab] = useState(searchParams.get("tab") || "profile");
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);

  // Address form
  const [newStreet, setNewStreet] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newState, setNewState] = useState("");
  const [newPincode, setNewPincode] = useState("");

  // Settings form
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    const t = searchParams.get("tab");
    if (t) setTab(t);
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditPhone(user.phone || "");
      fetch("/api/orders")
        .then((r) => (r.ok ? r.json() : { orders: [] }))
        .then((d) => setOrders(d.orders || []))
        .catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        const all: Product[] = d.products || [];
        setWishlistProducts(all.filter((p) => wishlist.includes(p.id)));
      })
      .catch(() => {});
  }, [wishlist]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitting(true);
    const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, phone }),
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      showToast(
        authMode === "login"
          ? `Welcome back, ${data.user.name}`
          : "Account created successfully!"
      );
      if (data.user.role === "admin") {
        router.push("/admin");
      }
    } else {
      showToast(data.error || "Authentication failed", "error");
    }
    setAuthSubmitting(false);
  };

  const quickDemoLogin = async (demoEmail: string, demoPass: string) => {
    setAuthSubmitting(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: demoEmail, password: demoPass }),
    });
    const data = await res.json();
    if (res.ok) {
      setUser(data.user);
      showToast(`Signed in as ${data.user.name}`);
      if (data.user.role === "admin") router.push("/admin");
    }
    setAuthSubmitting(false);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: editName,
        phone: editPhone,
        newPassword: newPassword || undefined,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      setNewPassword("");
      showToast("Profile settings updated");
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const addr: Address = {
      id: `addr-${Date.now()}`,
      label: "Saved Address",
      fullName: user.name,
      phone: user.phone || "",
      street: newStreet,
      city: newCity,
      state: newState,
      pincode: newPincode,
    };
    const nextAddresses = [...(user.addresses || []), addr];
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ addresses: nextAddresses }),
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      setNewStreet("");
      setNewCity("");
      setNewState("");
      setNewPincode("");
      showToast("Address saved");
    }
  };

  const handleRemoveAddress = async (id: string) => {
    if (!user) return;
    const nextAddresses = user.addresses.filter((a) => a.id !== id);
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ addresses: nextAddresses }),
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data.user);
      showToast("Address removed");
    }
  };

  if (authLoading) {
    return <div className="max-w-4xl mx-auto p-16 text-center">Loading account...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-[2rem] border border-[#E4DBD0] p-8 space-y-6 luxury-shadow">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-semibold text-[#2D221D]">
              {authMode === "login" ? "Welcome Back" : "Create Your Account"}
            </h1>
            <p className="text-xs text-[#5C4B43] mt-1">
              {authMode === "login"
                ? "Access your orders, saved addresses, and wishlist."
                : "Join De Flora for effortless floral gifting."}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-3.5">
            {authMode === "register" && (
              <>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
                />
              </>
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
            />
            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-3.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
            >
              {authSubmitting
                ? "Please wait..."
                : authMode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          <div className="border-t border-[#E4DBD0] pt-4 space-y-2">
            <p className="text-[11px] uppercase tracking-wider text-center text-[#8A7970]">
              Instant Demo Access
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickDemoLogin("aarav@example.com", "Fleur@2026")}
                className="py-2 rounded-full border border-[#E4DBD0] text-xs font-medium hover:bg-[#F3EDE4] transition"
              >
                Demo Customer
              </button>
              <button
                type="button"
                onClick={() => quickDemoLogin("admin@deflora.in", "Admin@2026")}
                className="py-2 rounded-full border border-[#E4DBD0] text-xs font-medium hover:bg-[#F3EDE4] transition"
              >
                Demo Admin
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-[#5C4B43]">
            {authMode === "login" ? "New to De Flora? " : "Already have an account? "}
            <button
              type="button"
              onClick={() => setAuthMode(authMode === "login" ? "register" : "login")}
              className="font-semibold text-[#2D221D] underline"
            >
              {authMode === "login" ? "Register" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#E4DBD0] mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            Client Sanctuary
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
            Hello, {user.name}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {user.role === "admin" && (
            <Link
              href="/admin"
              className="px-5 py-2.5 rounded-full bg-[#7D937C] text-[#FAF7F2] text-xs font-medium"
            >
              Open Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E4DBD0] bg-white text-xs font-medium text-[#2D221D] hover:bg-[#F3EDE4]"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 space-y-2">
          {[
            { id: "profile", label: "Customer Profile", icon: UserIcon },
            { id: "orders", label: "Order History & Tracking", icon: Package },
            { id: "addresses", label: "Saved Addresses", icon: MapPin },
            { id: "wishlist", label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
            { id: "settings", label: "Account Settings", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition ${
                  tab === item.id
                    ? "bg-[#2D221D] text-[#FAF7F2]"
                    : "bg-white border border-[#E4DBD0] text-[#5C4B43] hover:bg-[#F3EDE4]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9">
          {tab === "profile" && (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-4 luxury-shadow">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Profile Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Full Name</p>
                  <p className="font-semibold text-[#2D221D] mt-0.5">{user.name}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Email Address</p>
                  <p className="font-semibold text-[#2D221D] mt-0.5">{user.email}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Phone</p>
                  <p className="font-semibold text-[#2D221D] mt-0.5">
                    {user.phone || "Not provided"}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0]">
                  <p className="text-xs text-[#8A7970]">Total Orders</p>
                  <p className="font-semibold text-[#2D221D] mt-0.5">{orders.length}</p>
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Order History & Live Tracking
              </h2>
              {orders.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-10 text-center text-sm text-[#5C4B43]">
                  You haven&apos;t placed any orders yet.
                </div>
              ) : (
                orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4DBD0] pb-3">
                      <div>
                        <p className="font-semibold text-sm text-[#2D221D]">
                          Order {ord.orderNumber}
                        </p>
                        <p className="text-xs text-[#8A7970]">
                          Placed on {new Date(ord.createdAt).toLocaleDateString("en-IN")}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#7D937C]/15 text-[#5C715B] text-xs font-semibold">
                          {ord.orderStatus}
                        </span>
                        <span className="font-serif text-xl font-semibold text-[#2D221D]">
                          ₹{ord.total.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>

                    {/* Tracking Steps */}
                    <div className="grid grid-cols-4 gap-2 text-[11px] text-center pt-1">
                      {["Confirmed", "Preparing Bouquet", "Out for Delivery", "Delivered"].map(
                        (step) => {
                          const stages = [
                            "Confirmed",
                            "Preparing Bouquet",
                            "Out for Delivery",
                            "Delivered",
                          ];
                          const currentIdx = stages.indexOf(ord.orderStatus);
                          const stepIdx = stages.indexOf(step);
                          const reached = stepIdx <= currentIdx;
                          return (
                            <div key={step} className="space-y-1">
                              <div
                                className={`h-1.5 rounded-full ${
                                  reached ? "bg-[#7D937C]" : "bg-[#E4DBD0]"
                                }`}
                              />
                              <span
                                className={
                                  reached ? "text-[#2D221D] font-medium" : "text-[#8A7970]"
                                }
                              >
                                {step}
                              </span>
                            </div>
                          );
                        }
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow">
                <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                  Saved Addresses
                </h2>
                {user.addresses.length === 0 ? (
                  <p className="text-sm text-[#5C4B43]">No saved addresses yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {user.addresses.map((a) => (
                      <div
                        key={a.id}
                        className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E4DBD0] flex justify-between items-start gap-2"
                      >
                        <div className="text-sm">
                          <p className="font-semibold text-[#2D221D]">{a.label}</p>
                          <p className="text-[#5C4B43] text-xs mt-1">
                            {a.street}, {a.city}, {a.state} - {a.pincode}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAddress(a.id)}
                          className="text-[#8A7970] hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleAddAddress}
                className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow"
              >
                <h3 className="font-serif text-xl font-semibold text-[#2D221D]">
                  Add New Address
                </h3>
                <input
                  type="text"
                  required
                  value={newStreet}
                  onChange={(e) => setNewStreet(e.target.value)}
                  placeholder="Street / Building / Apartment"
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="City"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newState}
                    onChange={(e) => setNewState(e.target.value)}
                    placeholder="State"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newPincode}
                    onChange={(e) => setNewPincode(e.target.value)}
                    placeholder="PIN Code"
                    className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium"
                >
                  <Plus className="w-3.5 h-3.5" /> Save Address
                </button>
              </form>
            </div>
          )}

          {tab === "wishlist" && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Saved Wishlist
              </h2>
              {wishlistProducts.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E4DBD0] p-10 text-center text-sm text-[#5C4B43]">
                  Your wishlist is empty. Tap the heart icon on any arrangement to save it.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "settings" && (
            <form
              onSubmit={handleSaveSettings}
              className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-4 luxury-shadow max-w-xl"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
                Account Settings
              </h2>
              <div>
                <label className="block text-xs text-[#8A7970] mb-1">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#8A7970] mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#8A7970] mb-1">
                  New Password (leave blank to keep current)
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
              >
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto p-16 text-center">Loading...</div>}>
      <AccountContent />
    </Suspense>
  );
}
