import React from "react";
import Link from "next/link";
import { CheckCircle2, PackageCheck } from "lucide-react";
import { getOrderById } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#2D221D]">Order Not Found</h1>
        <Link
          href="/shop"
          className="inline-block mt-6 px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="bg-white rounded-[2.5rem] border border-[#E4DBD0] p-8 sm:p-12 text-center space-y-6 luxury-shadow">
        <div className="w-16 h-16 rounded-full bg-[#7D937C]/15 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8 text-[#7D937C]" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            Order Confirmed
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
            Thank You, {order.customerName}
          </h1>
          <p className="text-sm text-[#5C4B43] mt-2">
            Your floral order <strong>{order.orderNumber}</strong> is being prepared by our
            master florists.
          </p>
        </div>

        <div className="bg-[#FAF7F2] rounded-2xl border border-[#E4DBD0] p-5 text-left text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-[#8A7970]">Order Number</span>
            <span className="font-semibold text-[#2D221D]">{order.orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8A7970]">Payment Status</span>
            <span className="font-semibold text-[#7D937C]">
              {order.paymentStatus} ({order.paymentMethod.toUpperCase()})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8A7970]">Delivery Address</span>
            <span className="font-medium text-[#2D221D] text-right">
              {order.shippingAddress.street}, {order.shippingAddress.city} -{" "}
              {order.shippingAddress.pincode}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#E4DBD0]">
            <span className="font-medium text-[#2D221D]">Total Paid</span>
            <span className="font-serif text-xl font-semibold text-[#2D221D]">
              ₹{order.total.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/account?tab=orders"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
          >
            <PackageCheck className="w-4 h-4" />
            Track Your Order
          </Link>
          <Link
            href="/shop"
            className="px-7 py-3 rounded-full border border-[#E4DBD0] text-[#2D221D] text-sm font-medium"
          >
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  );
}
