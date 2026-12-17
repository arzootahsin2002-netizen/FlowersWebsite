import React from "react";
import PolicyLayout from "@/components/PolicyLayout";

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Client Care"
      title="Shipping & Delivery Policy"
      updated="December 2026"
    >
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        Same-Day Chilled Delivery
      </h2>
      <p>
        Orders placed before 4:00 PM IST qualify for same-day delivery across Mumbai,
        Delhi NCR, Bengaluru, Hyderabad, and Pune. Orders placed after 4:00 PM are
        scheduled for the next morning harvest window.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        Delivery Charges
      </h2>
      <p>
        Complimentary chilled courier delivery is included on all orders of ₹1,999 or
        above. A flat ₹149 boutique courier fee applies to orders below ₹1,999.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        Recipient Availability
      </h2>
      <p>
        If the recipient is unavailable at the time of delivery, our courier will
        coordinate by phone to leave the arrangement in a shaded, secure reception or
        with a neighbor as instructed.
      </p>
    </PolicyLayout>
  );
}
