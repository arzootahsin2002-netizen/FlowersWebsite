"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, showToast } = useStore();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [couponLoading, setCouponLoading] = useState(false);

  const deliveryCharge = cartSubtotal === 0 || cartSubtotal >= 1999 ? 0 : 149;
  const discount = appliedCoupon?.discount || 0;
  const total = Math.max(0, cartSubtotal + deliveryCharge - discount);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    const res = await fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponCode, subtotal: cartSubtotal }),
    });
    const data = await res.json();
    if (res.ok) {
      setAppliedCoupon({ code: data.coupon.code, discount: data.discount });
      sessionStorage.setItem(
        "atelier_fleur_coupon",
        JSON.stringify({ code: data.coupon.code, discount: data.discount })
      );
      showToast(`Coupon ${data.coupon.code} applied!`);
    } else {
      showToast(data.error || "Invalid coupon", "error");
    }
    setCouponLoading(false);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#F3EDE4] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7 text-[#7D937C]" />
        </div>
        <h1 className="font-serif text-4xl font-semibold text-[#2D221D]">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-[#5C4B43]">
          Explore our hand-tied bouquets or compose your own bespoke floral arrangement.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/shop"
            className="px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
          >
            Browse Flowers
          </Link>
          <Link
            href="/customize"
            className="px-7 py-3 rounded-full border border-[#E4DBD0] bg-white text-[#2D221D] text-sm font-medium"
          >
            Customize a Bouquet
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-semibold text-[#2D221D] mb-8">
        Your Shopping Bag
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-[#E4DBD0] p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center luxury-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-28 rounded-2xl object-cover bg-[#F3EDE4] shrink-0"
              />

              <div className="flex-1 space-y-1">
                <h2 className="font-serif text-xl font-semibold text-[#2D221D]">
                  {item.name}
                </h2>
                <div className="text-xs text-[#8A7970] space-y-0.5">
                  {item.color && <p>Colour: {item.color}</p>}
                  {item.deliveryDate && <p>Delivery Date: {item.deliveryDate}</p>}
                  {item.isCustom && item.customDetails && (
                    <p className="text-[#5C4B43]">
                      {item.customDetails.wrapping} · {item.customDetails.ribbon} ·{" "}
                      {item.customDetails.decorativeElement}
                    </p>
                  )}
                </div>
                <p className="text-sm font-semibold text-[#2D221D] pt-1">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <div className="inline-flex items-center rounded-full border border-[#E4DBD0] bg-[#FAF7F2] px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1.5 text-[#2D221D]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1.5 text-[#2D221D]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Remove item"
                  className="p-2 rounded-full text-[#8A7970] hover:text-[#B91C1C] hover:bg-[#F3EDE4] transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 space-y-6 luxury-shadow">
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Order Summary
          </h2>

          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <div className="relative flex-1">
              <Tag className="w-4 h-4 text-[#8A7970] absolute left-3.5 top-3" />
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon (e.g. FLEUR10)"
                className="w-full rounded-full border border-[#E4DBD0] bg-[#FAF7F2] pl-9 pr-3 py-2 text-xs text-[#2D221D]"
              />
            </div>
            <button
              type="submit"
              disabled={couponLoading}
              className="px-4 py-2 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium hover:bg-[#7D937C] transition"
            >
              Apply
            </button>
          </form>

          <div className="space-y-3 text-sm text-[#5C4B43] border-y border-[#E4DBD0] py-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-[#2D221D]">
                ₹{cartSubtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Chilled Delivery</span>
              <span className="font-medium text-[#7D937C]">
                {deliveryCharge === 0 ? "Complimentary" : `₹${deliveryCharge}`}
              </span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-[#7D937C]">
                <span>Discount ({appliedCoupon.code})</span>
                <span>-₹{appliedCoupon.discount.toLocaleString("en-IN")}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-medium text-[#2D221D]">Final Total</span>
            <span className="font-serif text-3xl font-semibold text-[#2D221D]">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            href="/checkout"
            className="w-full py-4 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition flex items-center justify-center gap-2"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
