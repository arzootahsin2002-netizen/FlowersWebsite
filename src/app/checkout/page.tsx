"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard, Lock, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Razorpay?: any;
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, clearCart, user, showToast } = useStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [stateName, setStateName] = useState("Maharashtra");
  const [pincode, setPincode] = useState("");
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [giftMessage, setGiftMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "cod">("razorpay");
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.name);
      setEmail((prev) => prev || user.email);
      setPhone((prev) => prev || user.phone || "");
      const defAddr = user.addresses?.[0];
      if (defAddr) {
        setStreet((prev) => prev || defAddr.street);
        setCity((prev) => prev || defAddr.city);
        setStateName((prev) => prev || defAddr.state);
        setPincode((prev) => prev || defAddr.pincode);
      }
    }
    try {
      const saved = sessionStorage.getItem("atelier_fleur_coupon");
      if (saved) setCoupon(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, [user]);

  const deliveryCharge = cartSubtotal === 0 || cartSubtotal >= 1999 ? 0 : 149;
  const discount = coupon?.discount || 0;
  const total = Math.max(0, cartSubtotal + deliveryCharge - discount);

  const finalizeOrder = async (razorpayOrderId?: string, razorpayPaymentId?: string) => {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: fullName,
        customerEmail: email,
        customerPhone: phone,
        shippingAddress: { street, city, state: stateName, pincode },
        items: cart.map((i) => ({
          productId: i.productId,
          name: i.name,
          image: i.image,
          price: i.price,
          quantity: i.quantity,
          color: i.color,
          deliveryDate: i.deliveryDate || deliveryDate,
          isCustom: i.isCustom,
          customDetails: i.customDetails,
        })),
        subtotal: cartSubtotal,
        deliveryCharge,
        discount,
        couponCode: coupon?.code,
        total,
        paymentMethod,
        razorpayOrderId,
        razorpayPaymentId,
        deliveryDate,
        giftMessage,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      sessionStorage.removeItem("atelier_fleur_coupon");
      clearCart();
      router.push(`/order-confirmation/${data.order.orderNumber}`);
    } else {
      showToast(data.error || "Could not place order", "error");
      setPlacing(false);
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Your bag is empty", "error");
      return;
    }
    setPlacing(true);

    if (paymentMethod === "cod") {
      await finalizeOrder();
      return;
    }

    // Razorpay payment flow
    const initRes = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: total }),
    });
    const initData = await initRes.json();

    if (!initRes.ok) {
      showToast("Payment initiation failed", "error");
      setPlacing(false);
      return;
    }

    if (initData.demoMode || typeof window.Razorpay === "undefined") {
      // Smooth demo Razorpay confirmation when live keys/script aren't loaded
      await finalizeOrder(initData.orderId, `pay_demo_${Date.now()}`);
      return;
    }

    const rzp = new window.Razorpay({
      key: initData.keyId,
      amount: initData.amount,
      currency: initData.currency,
      name: "De Flora",
      description: "Luxury Floral Order",
      order_id: initData.orderId,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      handler: async function (response: any) {
        await finalizeOrder(response.razorpay_order_id, response.razorpay_payment_id);
      },
      prefill: { name: fullName, email, contact: phone },
      theme: { color: "#2D221D" },
    });
    rzp.open();
    setPlacing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-4xl font-semibold text-[#2D221D] mb-8">
        Checkout & Delivery
      </h1>

      <form
        onSubmit={handlePlaceOrder}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-7 space-y-8">
          {/* Customer Info */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 space-y-4 luxury-shadow">
            <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
              1. Recipient & Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile Number (+91)"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm sm:col-span-2"
              />
            </div>
          </section>

          {/* Delivery Address */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 space-y-4 luxury-shadow">
            <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
              2. Delivery Address & Schedule
            </h2>
            <input
              type="text"
              required
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="House / Flat No., Building, Street"
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <input
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                placeholder="State"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
              />
              <input
                type="text"
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="PIN Code"
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs text-[#8A7970] mb-1">
                  Delivery Date
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#8A7970] mb-1">
                  Gift Note (Optional)
                </label>
                <input
                  type="text"
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Handwritten card message..."
                  className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
                />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 space-y-4 luxury-shadow">
            <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
              3. Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("razorpay")}
                className={`p-4 rounded-2xl border text-left transition ${
                  paymentMethod === "razorpay"
                    ? "border-[#2D221D] bg-[#F3EDE4] ring-1 ring-[#2D221D]"
                    : "border-[#E4DBD0]"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-sm text-[#2D221D]">
                  <CreditCard className="w-4 h-4 text-[#7D937C]" />
                  Razorpay (UPI / Cards / NetBanking)
                </div>
                <p className="text-xs text-[#5C4B43] mt-1">
                  Instant encrypted Indian online payment
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`p-4 rounded-2xl border text-left transition ${
                  paymentMethod === "cod"
                    ? "border-[#2D221D] bg-[#F3EDE4] ring-1 ring-[#2D221D]"
                    : "border-[#E4DBD0]"
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-sm text-[#2D221D]">
                  <Truck className="w-4 h-4 text-[#7D937C]" />
                  Cash on Delivery
                </div>
                <p className="text-xs text-[#5C4B43] mt-1">
                  Pay upon boutique courier arrival
                </p>
              </button>
            </div>
          </section>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 space-y-5 luxury-shadow">
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Your Bouquet Summary
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 text-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-16 rounded-xl object-cover bg-[#F3EDE4]"
                />
                <div className="flex-1">
                  <p className="font-medium text-[#2D221D]">{item.name}</p>
                  <p className="text-xs text-[#8A7970]">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-[#2D221D]">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>

          <div className="border-y border-[#E4DBD0] py-4 space-y-2 text-sm text-[#5C4B43]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{cartSubtotal.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>{deliveryCharge === 0 ? "Complimentary" : `₹${deliveryCharge}`}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#7D937C]">
                <span>Coupon ({coupon?.code})</span>
                <span>-₹{discount.toLocaleString("en-IN")}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-baseline">
            <span className="font-medium text-[#2D221D]">Total Payable</span>
            <span className="font-serif text-3xl font-semibold text-[#2D221D]">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>

          <button
            type="submit"
            disabled={placing}
            className="w-full py-4 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Lock className="w-4 h-4" />
            {placing
              ? "Processing Order..."
              : paymentMethod === "razorpay"
              ? "Pay & Confirm Order"
              : "Confirm Cash on Delivery Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
