"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Do you offer same-day flower delivery?",
    a: "Yes. Orders placed before 4:00 PM IST are eligible for same-day chilled courier delivery across Mumbai, Delhi NCR, Bengaluru, Hyderabad, and Pune.",
  },
  {
    q: "How long will my De Flora bouquet stay fresh?",
    a: "Most of our bouquets last 7 to 10 days (and Oriental lilies or orchids even longer) when stems are trimmed diagonally every two days and placed in cool water.",
  },
  {
    q: "Can I customize the flowers, wrapping, and message card?",
    a: "Absolutely. Visit our Customize Your Bouquet studio to select stem variety, colour palette, stem count, linen wrapping, silk ribbon, and a handwritten message.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, Credit/Debit Cards, NetBanking, and Wallets via Razorpay, as well as Cash on Delivery for select pin codes.",
  },
  {
    q: "Are your bouquets wrapped in plastic?",
    a: "Never. We use breathable raw French linen, artisanal kraft paper, cotton tissue, and keepsake hatboxes.",
  },
];

export default function FAQPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
          Client Care
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div
              key={item.q}
              className="bg-white rounded-3xl border border-[#E4DBD0] overflow-hidden luxury-shadow"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-serif text-xl font-semibold text-[#2D221D]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#7D937C] transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open && (
                <div className="px-6 pb-5 text-sm text-[#5C4B43] leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
