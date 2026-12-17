import React from "react";
import PolicyLayout from "@/components/PolicyLayout";

export default function ReturnPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Client Care"
      title="Return & Refund Policy"
      updated="December 2026"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        7-Day Freshness Promise
      </h2>
      <p>
        Because fresh flowers are perishable, we do not accept physical returns.
        However, every De Flora arrangement is backed by our Freshness Promise.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        Damaged or Wilted Arrivals
      </h2>
      <p>
        If your bouquet arrives damaged or wilts prematurely within 48 hours of
        delivery, please send a photograph to concierge@deflora.in with your order
        number. We will promptly dispatch a complimentary replacement bouquet or issue a
        full refund to your original payment method within 5–7 business days.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        Cancellations
      </h2>
      <p>
        Orders cancelled at least 12 hours before the scheduled delivery date receive a
        100% refund.
      </p>
    </PolicyLayout>
  );
}
