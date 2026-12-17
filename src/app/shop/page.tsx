"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

const FLOWER_TYPES = [
  "All",
  "Roses",
  "Tulips",
  "Lilies",
  "Orchids",
  "Sunflowers",
  "Carnations",
  "Gerberas",
  "Mixed Flowers",
  "Seasonal Flowers",
  "Exotic Flowers",
];

const COLORS = [
  "All",
  "Crimson Red",
  "Blush Pink",
  "Ivory White",
  "Champagne",
  "Golden Yellow",
  "Peach",
  "Lavender",
  "Sage Green",
];

const OCCASIONS = [
  "All",
  "Anniversary",
  "Birthday",
  "Wedding",
  "Romance",
  "Housewarming",
  "Thank You",
  "Congratulations",
  "Corporate",
];

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [color, setColor] = useState(searchParams.get("color") || "All");
  const [occasion, setOccasion] = useState(searchParams.get("occasion") || "All");
  const [maxPrice, setMaxPrice] = useState<number>(6000);
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
    setOccasion(searchParams.get("occasion") || "All");
    setSearch(searchParams.get("search") || "");
    if (searchParams.get("sort")) setSort(searchParams.get("sort") || "popular");
  }, [searchParams]);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setLoading(true);
      const params = new URLSearchParams();
      if (category !== "All") params.set("category", category);
      if (color !== "All") params.set("color", color);
      if (occasion !== "All") params.set("occasion", occasion);
      if (maxPrice < 6000) params.set("maxPrice", String(maxPrice));
      if (sort) params.set("sort", sort);
      if (search) params.set("search", search);

      try {
        const res = await fetch(`/api/products?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = await res.json();
          setProducts(data.products || []);
        }
      } catch {
        // ignore abort
      } finally {
        setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [category, color, occasion, maxPrice, sort, search]);

  const resetFilters = () => {
    setCategory("All");
    setColor("All");
    setOccasion("All");
    setMaxPrice(6000);
    setSort("popular");
    setSearch("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="border-b border-[#E4DBD0] pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            Boutique Collection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-1">
            Shop Flowers & Arrangements
          </h1>
          <p className="text-sm text-[#5C4B43] mt-2">
            Hand-tied bouquets, single-varietal stems, and sculptural floral compositions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#E4DBD0] bg-white text-xs font-medium text-[#2D221D]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
            className="rounded-full border border-[#E4DBD0] bg-white px-4 py-2.5 text-xs font-medium text-[#2D221D] focus:outline-none focus:border-[#7D937C]"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 space-y-6 ${
            filtersOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-6 luxury-shadow">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-[#2D221D]">
                Refine Selection
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-[#7D937C] hover:underline"
              >
                Reset all
              </button>
            </div>

            {search && (
              <div className="flex items-center justify-between bg-[#F3EDE4] px-3 py-2 rounded-xl text-xs">
                <span>Search: &ldquo;{search}&rdquo;</span>
                <button type="button" onClick={() => setSearch("")}>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Flower Type */}
            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-3">
                Flower Type
              </h3>
              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {FLOWER_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCategory(t)}
                    className={`w-full text-left px-3 py-1.5 rounded-xl text-sm transition ${
                      category === t
                        ? "bg-[#2D221D] text-[#FAF7F2] font-medium"
                        : "text-[#5C4B43] hover:bg-[#F3EDE4]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-3">
                Colour Palette
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`px-3 py-1 rounded-full text-xs border transition ${
                      color === c
                        ? "bg-[#E8C5C0] border-[#C98F88] text-[#2D221D] font-medium"
                        : "bg-[#FAF7F2] border-[#E4DBD0] text-[#5C4B43] hover:border-[#2D221D]/40"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-3">
                Occasion
              </h3>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-3 py-2 text-sm text-[#2D221D]"
              >
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="uppercase tracking-wider font-semibold text-[#8A7970]">
                  Max Price
                </span>
                <span className="font-semibold text-[#2D221D]">
                  ₹{maxPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={6000}
                step={250}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#7D937C]"
              />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-[420px] rounded-3xl bg-[#F3EDE4] animate-pulse"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#E4DBD0] p-14 text-center">
              <h3 className="font-serif text-2xl font-semibold text-[#2D221D]">
                No blooms match your current filters
              </h3>
              <p className="text-sm text-[#5C4B43] mt-2 mb-6">
                Try broadening your colour or price selection to explore our full studio collection.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs text-[#8A7970] mb-4">
                Showing {products.length} {products.length === 1 ? "arrangement" : "arrangements"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-12 text-center">Loading boutique...</div>}>
      <ShopContent />
    </Suspense>
  );
}
