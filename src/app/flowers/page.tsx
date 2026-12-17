import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories, getProducts } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function FlowersPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-20">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
          Ten Curated Varietals
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
          Flower Categories
        </h1>
        <p className="text-sm sm:text-base text-[#5C4B43] mt-3 leading-relaxed">
          Explore our botanical directory—from velvety Ecuadorian roses and Dutch
          tulips to rare proteas and fragrant Oriental lilies.
        </p>
      </div>

      {/* Category Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`#${cat.slug}`}
            className="group bg-white rounded-3xl border border-[#E4DBD0] overflow-hidden luxury-shadow hover:luxury-shadow-hover hover:-translate-y-1.5 transition-all duration-500 ease-out luxury-shine"
          >
            <div className="aspect-[4/3] bg-[#F3EDE4] overflow-hidden">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-4">
              <h2 className="font-serif text-xl font-semibold text-[#2D221D] group-hover:text-[#7D937C] transition">
                {cat.name}
              </h2>
              <p className="text-xs text-[#5C4B43] mt-1 line-clamp-2">{cat.description}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Each Category Section with its Collection */}
      <div className="space-y-16">
        {categories.map((cat) => {
          const catProducts = products.filter(
            (p) => p.category.toLowerCase() === cat.name.toLowerCase()
          );
          return (
            <section
              key={cat.id}
              id={cat.slug}
              className="scroll-mt-28 pt-10 border-t border-[#E4DBD0]"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="max-w-xl">
                  <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D221D]">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-[#5C4B43] mt-1.5">{cat.description}</p>
                </div>
                <Link
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D221D] hover:text-[#7D937C] transition"
                >
                  Shop {cat.name} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {catProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {catProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="bg-[#F3EDE4]/70 rounded-3xl p-8 text-center text-sm text-[#5C4B43]">
                  Seasonal {cat.name.toLowerCase()} are available through our{" "}
                  <Link href="/customize" className="underline font-medium text-[#2D221D]">
                    Bespoke Bouquet Studio
                  </Link>
                  .
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
