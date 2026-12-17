import React from "react";
import PolicyLayout from "@/components/PolicyLayout";

export default function TermsPage() {
  return (
    <PolicyLayout eyebrow="Legal" title="Terms & Conditions" updated="December 2026">
      <p>
        By accessing or placing an order on De Flora, you agree to the terms
        outlined below.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        1. Natural Floral Variations
      </h2>
      <p>
        Flowers are living botanicals. While our florists match the colour palette,
        stem count, and aesthetic of every photograph, minor seasonal substitutions of
        equal or greater value may occur to ensure peak freshness.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        2. Pricing & Coupons
      </h2>
      <p>
        All prices are listed in Indian Rupees (INR) inclusive of applicable taxes.
        Promotional codes apply only to qualifying order subtotals.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        3. Order Modifications
      </h2>
      <p>
        Delivery dates or gift messages may be modified up to 6 hours prior to the
        scheduled dispatch window by contacting our concierge.
      </p>
    </PolicyLayout>
  );
}
