"use client";

import React, { useEffect, useState } from "react";
import { Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const BOUQUET_COLLECTIONS = [
  "All Bouquets",
  "Romantic Rose Bouquets",
  "Birthday Bouquets",
  "Wedding Bouquets",
  "Anniversary Bouquets",
  "Luxury Flower Arrangements",
  "Mixed Flower Bouquets",
  "Premium Gift Bouquets",
];

export default function BouquetsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState("All Bouquets");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const params = new URLSearchParams();
      if (selected !== "All Bouquets") {
        params.set("bouquetCategory", selected);
      }
      const res = await fetch(`/api/products?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setProducts(
          (data.products || []).filter(
            (p: Product) => p.bouquetCategory || p.type === "bouquet" || p.type === "arrangement"
          )
        );
      }
      setLoading(false);
    }
    load();
  }, [selected]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
          Signature Compositions
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
          The Bouquet Collection
        </h1>
        <p className="text-sm sm:text-base text-[#5C4B43] mt-3 leading-relaxed">
          From romantic rose hand-ties and bridal cascades to keepsake hatbox arrangements,
          each bouquet is wrapped in raw linen and finished with silk ribbon.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {BOUQUET_COLLECTIONS.map((col) => (
          <button
            key={col}
            type="button"
            onClick={() => setSelected(col)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition border ${
              selected === col
                ? "bg-[#2D221D] text-[#FAF7F2] border-[#2D221D]"
                : "bg-white text-[#5C4B43] border-[#E4DBD0] hover:border-[#2D221D]/40"
            }`}
          >
            {col}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-[420px] rounded-3xl bg-[#F3EDE4] animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#E4DBD0] p-12 text-center">
          <p className="font-serif text-2xl text-[#2D221D]">
            No bouquets found in this collection right now.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
