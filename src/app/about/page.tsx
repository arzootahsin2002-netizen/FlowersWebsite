import React from "react";
import Link from "next/link";
import { Flower2, HeartHandshake, Leaf } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            Our Heritage
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] leading-tight">
            Botanical Craftsmanship Rooted in Quiet Luxury
          </h1>
          <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed">
            Founded in Mumbai, De Flora was born from a desire to elevate floral
            gifting beyond rushed, plastic-wrapped bouquets. We partner directly with
            sustainable high-altitude farms in the Nilgiris, Pune, and Holland to bring
            garden-fresh stems to your table within hours of harvest.
          </p>
          <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed">
            Every arrangement is composed by hand using natural French linen, raw silk
            ribbons, and biodegradable hydration wraps—honoring both the recipient and
            the earth.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block px-7 py-3.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
            >
              Explore Our Collection
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-[2.5rem] overflow-hidden luxury-shadow border-4 border-white">
            <img
              src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80"
              alt="De Flora studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-3 luxury-shadow">
          <Flower2 className="w-6 h-6 text-[#7D937C]" />
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Peak-Bloom Sourcing
          </h2>
          <p className="text-sm text-[#5C4B43]">
            Stems are harvested at dawn and transported in temperature-controlled vans to
            preserve fragrance and petal structure.
          </p>
        </div>
        <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-3 luxury-shadow">
          <Leaf className="w-6 h-6 text-[#7D937C]" />
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Plastic-Free Wrapping
          </h2>
          <p className="text-sm text-[#5C4B43]">
            We wrap exclusively in breathable cotton linen, kraft paper, and keepsake
            suede hatboxes.
          </p>
        </div>
        <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-3 luxury-shadow">
          <HeartHandshake className="w-6 h-6 text-[#7D937C]" />
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Artisanal Service
          </h2>
          <p className="text-sm text-[#5C4B43]">
            Each bouquet includes handwritten cotton stationery, flower food, and
            dedicated concierge tracking.
          </p>
        </div>
      </div>
    </div>
  );
}
