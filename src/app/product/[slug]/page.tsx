"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist, showToast } = useStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [deliveryDate, setDeliveryDate] = useState("");

  // Review form
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [submittingRev, setSubmittingRev] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await fetch(`/api/products/${slug}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data.product);
        setSelectedColor(data.product.colors?.[0] || "Signature Palette");

        const relRes = await fetch(
          `/api/products?category=${encodeURIComponent(data.product.category)}`
        );
        if (relRes.ok) {
          const relData = await relRes.json();
          setRelated(
            (relData.products || [])
              .filter((p: Product) => p.id !== data.product.id)
              .slice(0, 4)
          );
        }
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="aspect-[4/5] rounded-3xl bg-[#F3EDE4] animate-pulse" />
        <div className="space-y-4">
          <div className="h-10 bg-[#F3EDE4] rounded-xl w-3/4 animate-pulse" />
          <div className="h-6 bg-[#F3EDE4] rounded-xl w-1/3 animate-pulse" />
          <div className="h-32 bg-[#F3EDE4] rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2D221D]">Arrangement Not Found</h1>
        <Link
          href="/shop"
          className="inline-block mt-6 px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const effectivePrice = product.discountPrice ?? product.price;
  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const isWishlisted = wishlist.includes(product.id);

  const handleAdd = (buyNow = false) => {
    addToCart({
      id: `${product.id}-${selectedColor}-${deliveryDate || "standard"}`,
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.images[0],
      price: effectivePrice,
      quantity,
      color: selectedColor,
      deliveryDate: deliveryDate || undefined,
    });
    if (buyNow) {
      router.push("/checkout");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingRev(true);
    const res = await fetch(`/api/products/${product.id}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: revName,
        rating: revRating,
        comment: revComment,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setProduct(data.product);
      setRevName("");
      setRevComment("");
      setRevRating(5);
      showToast("Thank you for sharing your floral review!");
    }
    setSubmittingRev(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      <div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#8A7970] hover:text-[#2D221D] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#F3EDE4] border border-[#E4DBD0] luxury-shadow">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-24 rounded-2xl overflow-hidden border-2 transition ${
                      activeImage === idx
                        ? "border-[#2D221D]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3 text-xs text-[#7D937C] font-semibold uppercase tracking-widest">
                <span>{product.category}</span>
                {product.bouquetCategory && <span>· {product.bouquetCategory}</span>}
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.round(product.rating)
                          ? "fill-[#D8A39D] text-[#D8A39D]"
                          : "text-[#E4DBD0]"
                      }`}
                    />
                  ))}
                  <span className="text-sm font-medium text-[#2D221D] ml-1">
                    {product.rating.toFixed(1)}
                  </span>
                </div>
                <span className="text-xs text-[#8A7970]">
                  ({product.reviewCount} verified reviews)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-3xl font-semibold text-[#2D221D]">
                ₹{effectivePrice.toLocaleString("en-IN")}
              </span>
              {product.discountPrice && (
                <>
                  <span className="text-lg text-[#8A7970] line-through">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#7D937C]/15 text-[#5C715B] text-xs font-semibold">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm sm:text-base text-[#5C4B43] leading-relaxed">
              {product.description}
            </p>

            {/* Available Colours */}
            {product.colors.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-2.5">
                  Select Colour: <span className="text-[#2D221D]">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition ${
                        selectedColor === c
                          ? "bg-[#2D221D] text-[#FAF7F2] border-[#2D221D]"
                          : "bg-white text-[#2D221D] border-[#E4DBD0] hover:border-[#2D221D]/40"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Delivery Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-2">
                  Quantity
                </p>
                <div className="inline-flex items-center rounded-full border border-[#E4DBD0] bg-white px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#2D221D] hover:text-[#7D937C]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#2D221D] hover:text-[#7D937C]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-2">
                  Delivery Date
                </p>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#8A7970] absolute left-3.5 top-3" />
                  <input
                    type="date"
                    value={deliveryDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-full border border-[#E4DBD0] bg-white pl-10 pr-4 py-2 text-sm text-[#2D221D]"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => handleAdd(false)}
                className="flex-1 min-w-[160px] py-4 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition flex items-center justify-center gap-2 disabled:opacity-40"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => handleAdd(true)}
                className="flex-1 min-w-[160px] py-4 rounded-full bg-[#E8C5C0] text-[#2D221D] text-sm font-semibold hover:bg-[#D8A39D] transition disabled:opacity-40"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Wishlist"
                className="w-14 h-14 rounded-full border border-[#E4DBD0] bg-white flex items-center justify-center hover:bg-[#F3EDE4] transition"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted ? "fill-[#C98F88] text-[#C98F88]" : "text-[#2D221D]"
                  }`}
                />
              </button>
            </div>

            {/* Specifications */}
            <div className="bg-[#F3EDE4]/70 rounded-3xl p-6 border border-[#E4DBD0] space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#2D221D]">
                Botanical Specifications
              </h3>
              <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs sm:text-sm">
                {product.specifications.stemCount && (
                  <>
                    <dt className="text-[#8A7970]">Composition</dt>
                    <dd className="font-medium text-[#2D221D]">
                      {product.specifications.stemCount}
                    </dd>
                  </>
                )}
                {product.specifications.stemLength && (
                  <>
                    <dt className="text-[#8A7970]">Height / Size</dt>
                    <dd className="font-medium text-[#2D221D]">
                      {product.specifications.stemLength}
                    </dd>
                  </>
                )}
                {product.specifications.vaseLife && (
                  <>
                    <dt className="text-[#8A7970]">Vase Life</dt>
                    <dd className="font-medium text-[#2D221D]">
                      {product.specifications.vaseLife}
                    </dd>
                  </>
                )}
                {product.specifications.fragrance && (
                  <>
                    <dt className="text-[#8A7970]">Fragrance</dt>
                    <dd className="font-medium text-[#2D221D]">
                      {product.specifications.fragrance}
                    </dd>
                  </>
                )}
              </dl>
              {product.specifications.careTip && (
                <p className="text-xs text-[#5C4B43] pt-2 border-t border-[#E4DBD0]">
                  <strong>Care Ritual:</strong> {product.specifications.careTip}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-6 text-xs text-[#5C4B43] pt-1">
              <span className="inline-flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#7D937C]" /> Same-day chilled delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#7D937C]" /> 7-day freshness promise
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <section className="border-t border-[#E4DBD0] pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-3xl font-semibold text-[#2D221D]">
            Client Reviews
          </h2>
          <p className="text-sm text-[#5C4B43] mt-1 mb-6">
            Share your experience with this arrangement.
          </p>
          <form
            onSubmit={handleReviewSubmit}
            className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-4 luxury-shadow"
          >
            <input
              type="text"
              required
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
            />
            <select
              value={revRating}
              onChange={(e) => setRevRating(Number(e.target.value))}
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
            >
              <option value={5}>5 Stars — Exceptional</option>
              <option value={4}>4 Stars — Lovely</option>
              <option value={3}>3 Stars — Good</option>
            </select>
            <textarea
              rows={3}
              required
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Write your review..."
              className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm"
            />
            <button
              type="submit"
              disabled={submittingRev}
              className="px-6 py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium hover:bg-[#7D937C] transition"
            >
              {submittingRev ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {product.reviews.filter((r) => r.approved).length === 0 ? (
            <div className="bg-[#F3EDE4]/60 rounded-3xl p-8 text-sm text-[#5C4B43]">
              Be the first to leave a review for {product.name}.
            </div>
          ) : (
            product.reviews
              .filter((r) => r.approved)
              .map((r) => (
                <div
                  key={r.id}
                  className="bg-white rounded-3xl border border-[#E4DBD0] p-6 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-[#2D221D]">
                      {r.userName}
                    </span>
                    <span className="text-xs text-[#8A7970]">{r.date}</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(r.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-[#D8A39D] text-[#D8A39D]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#5C4B43]">{r.comment}</p>
                </div>
              ))
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="border-t border-[#E4DBD0] pt-14">
          <h2 className="font-serif text-3xl font-semibold text-[#2D221D] mb-8">
            You May Also Adore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
