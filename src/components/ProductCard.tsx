"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/context/StoreContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);
  const effectivePrice = product.discountPrice ?? product.price;
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-3xl border border-[#E4DBD0]/80 overflow-hidden luxury-shadow hover:luxury-shadow-hover hover:-translate-y-1.5 transition-all duration-500 ease-out flex flex-col">
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F3EDE4] luxury-shine">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D221D]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </Link>

        {/* Quick View Pill on Hover */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute bottom-3.5 left-1/2 -translate-x-1/2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 px-4 py-1.5 rounded-full bg-[#FAF7F2]/95 backdrop-blur-sm text-[#2D221D] text-[11px] font-medium tracking-wide shadow-md whitespace-nowrap hover:bg-[#2D221D] hover:text-[#FAF7F2]"
        >
          View Arrangement
        </Link>

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-3 py-1 rounded-full bg-[#FAF7F2]/95 text-[#2D221D] text-[11px] font-medium tracking-wide shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-3 py-1 rounded-full bg-[#7D937C] text-[#FAF7F2] text-[11px] font-medium">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FAF7F2]/90 backdrop-blur-sm flex items-center justify-center text-[#2D221D] hover:bg-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-sm"
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-300 ${
              isWishlisted ? "fill-[#C98F88] text-[#C98F88] scale-110" : "text-[#2D221D]"
            }`}
          />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-[#2D221D]/45 flex items-center justify-center">
            <span className="px-4 py-1.5 rounded-full bg-[#FAF7F2] text-[#2D221D] text-xs font-semibold">
              Currently Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-xs text-[#8A7970] mb-1.5">
            <span>{product.category}</span>
            <span className="inline-flex items-center gap-1 text-[#2D221D] font-medium">
              <Star className="w-3.5 h-3.5 fill-[#D8A39D] text-[#D8A39D]" />
              {product.rating.toFixed(1)}
              <span className="text-[#8A7970] font-normal">({product.reviewCount})</span>
            </span>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif text-xl font-semibold text-[#2D221D] group-hover:text-[#7D937C] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-[#5C4B43] mt-1 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#F3EDE4]">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-[#2D221D]">
              ₹{effectivePrice.toLocaleString("en-IN")}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-[#8A7970] line-through">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() =>
              addToCart({
                id: `${product.id}-${product.colors[0] || "default"}`,
                productId: product.id,
                name: product.name,
                slug: product.slug,
                image: product.images[0],
                price: effectivePrice,
                quantity: 1,
                color: product.colors[0],
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium hover:bg-[#7D937C] hover:scale-105 active:scale-95 disabled:opacity-40 transition-all duration-300"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
