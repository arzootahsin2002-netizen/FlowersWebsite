"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Flower2, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Thank you for joining the De Flora journal.");
    setEmail("");
  };

  return (
    <footer className="bg-[#2D221D] text-[#FAF7F2] pt-16 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FAF7F2]/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FAF7F2]/10 flex items-center justify-center">
                <Flower2 className="w-5 h-5 text-[#E8C5C0]" />
              </div>
              <span className="font-serif text-2xl font-semibold">De Flora</span>
            </div>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed">
              A luxury botanical house crafting timeless bouquets, bespoke floral
              arrangements, and farm-fresh stems delivered with care across India.
            </p>
            <div className="space-y-2 text-xs text-[#FAF7F2]/75 pt-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E8C5C0]" />
                14, Pali Hill, Bandra West, Mumbai 400050
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E8C5C0]" />
                +91 22 4890 3210
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E8C5C0]" />
                concierge@deflora.in
              </p>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-[#E8C5C0]">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link href="/shop" className="hover:text-[#E8C5C0] transition">
                  All Flowers & Arrangements
                </Link>
              </li>
              <li>
                <Link href="/flowers" className="hover:text-[#E8C5C0] transition">
                  Flower Categories
                </Link>
              </li>
              <li>
                <Link href="/bouquets" className="hover:text-[#E8C5C0] transition">
                  Signature Bouquets
                </Link>
              </li>
              <li>
                <Link href="/customize" className="hover:text-[#E8C5C0] transition">
                  Customize Your Bouquet
                </Link>
              </li>
              <li>
                <Link href="/shop?occasion=Wedding" className="hover:text-[#E8C5C0] transition">
                  Wedding Florals
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique & Policies */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-[#E8C5C0]">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link href="/about" className="hover:text-[#E8C5C0] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E8C5C0] transition">
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#E8C5C0] transition">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-[#E8C5C0] transition">
                  Shipping & Delivery Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="hover:text-[#E8C5C0] transition">
                  Return & Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#E8C5C0] transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#E8C5C0] transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4 text-[#E8C5C0]">
              Floral Journal
            </h4>
            <p className="text-sm text-[#FAF7F2]/75 mb-4 leading-relaxed">
              Receive seasonal bloom previews, private atelier invitations, and 10%
              off your first bouquet.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-[#FAF7F2]/10 border border-[#FAF7F2]/20 rounded-full px-4 py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/50 focus:outline-none focus:border-[#E8C5C0]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="p-2.5 rounded-full bg-[#E8C5C0] text-[#2D221D] hover:bg-[#FAF7F2] transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-6 flex items-center gap-3 text-xs text-[#FAF7F2]/65">
              <Instagram className="w-4 h-4 text-[#E8C5C0]" />
              <span>@deflora.in</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>© {new Date().getFullYear()} De Flora Botanicals Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/admin" className="hover:text-[#E8C5C0] transition">
              Boutique Admin
            </Link>
            <span>Razorpay Secured · Farm-Fresh Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
