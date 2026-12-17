import React from "react";
import PolicyLayout from "@/components/PolicyLayout";

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout eyebrow="Legal" title="Privacy Policy" updated="December 2026">
      <p>
        De Flora Botanicals Pvt. Ltd. respects your privacy and is committed to
        safeguarding the personal information you share when browsing or ordering from
        our boutique.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        1. Information We Collect
      </h2>
      <p>
        We collect your name, email address, phone number, delivery address, and gift
        card messages strictly to fulfill and deliver your floral orders and manage
        your customer account.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        2. Payment Security
      </h2>
      <p>
        All online transactions are processed through Razorpay using industry-standard
        TLS encryption. We do not store card numbers or UPI credentials on our servers.
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
        3. Contact
      </h2>
      <p>
        For privacy inquiries or data deletion requests, please email
        concierge@deflora.in.
      </p>
    </PolicyLayout>
  );
}
