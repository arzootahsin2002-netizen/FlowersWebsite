import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Star, Truck, Award, ShieldCheck } from "lucide-react";
import { getBanners, getCategories, getProducts } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import NewsletterBox from "@/components/NewsletterBox";

export const dynamic = "force-dynamic";

const OCCASIONS = [
  {
    name: "Anniversary",
    subtitle: "Timeless roses & keepsake hatboxes",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Birthday",
    subtitle: "Sunlit blooms & cheerful pastels",
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Wedding",
    subtitle: "Bridal cascades & ivory couture",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Housewarming",
    subtitle: "Sculptural orchids & fragrant lilies",
    image: "/images/housewarming-orchid.jpg",
  },
];

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    city: "Mumbai",
    quote:
      "The Blush Peony bouquet looked straight out of a Parisian atelier. Every stem arrived hydrated, fragrant, and exquisitely wrapped in linen.",
  },
  {
    name: "Vikramaditya Rao",
    city: "Bengaluru",
    quote:
      "I used the custom bouquet studio for our fifth anniversary. The wax-sealed note and Ecuadorian roses made the morning unforgettable.",
  },
  {
    name: "Meera Kapoor",
    city: "New Delhi",
    quote:
      "Finally a floral house in India that understands restraint, color harmony, and true boutique service. Same-day delivery was effortless.",
  },
];

export default async function HomePage() {
  const [products, categories, banners] = await Promise.all([
    getProducts(),
    getCategories(),
    getBanners(),
  ]);

  const heroBanner = banners.find((b) => b.placement === "hero" && b.active) || banners[0];
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const featuredBouquets = products.filter((p) => p.isFeatured && p.type === "bouquet").slice(0, 4);
  const seasonalCollection = products.filter((p) => p.isSeasonal).slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#F3EDE4]">
        {/* Subtle decorative botanical glow */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E8C5C0]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/3 w-80 h-80 rounded-full bg-[#7D937C]/15 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative">
          <div className="lg:col-span-6 space-y-6 z-10">
            <span className="animate-slide-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF7F2] border border-[#E4DBD0] text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Artisanal Floral House
            </span>
            <h1 className="animate-slide-up-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#2D221D] leading-[1.06] tracking-tight">
              {heroBanner?.title || "Flowers That Speak Your Heart"}
            </h1>
            <p className="animate-slide-up-delay-2 text-base sm:text-lg text-[#5C4B43] leading-relaxed max-w-xl">
              {heroBanner?.subtitle ||
                "Hand-crafted botanical arrangements, garden-fresh stems, and bespoke bouquets delivered with quiet luxury across India."}
            </p>
            <div className="animate-slide-up-delay-3 flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={heroBanner?.ctaLink || "/shop"}
                className="luxury-shine group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] hover:-translate-y-0.5 transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>{heroBanner?.ctaText || "Shop Now"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/customize"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#2D221D]/25 bg-[#FAF7F2] text-[#2D221D] text-sm font-medium hover:bg-[#E8C5C0]/35 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Customize a Bouquet</span>
              </Link>
            </div>

            <div className="animate-slide-up-delay-3 pt-6 grid grid-cols-3 gap-4 border-t border-[#E4DBD0] max-w-lg">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#2D221D]">Same-Day</p>
                <p className="text-xs text-[#8A7970]">Hand-delivered fresh</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#2D221D]">7+ Days</p>
                <p className="text-xs text-[#8A7970]">Vase life guarantee</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#2D221D]">4.9 ★</p>
                <p className="text-xs text-[#8A7970]">2,400+ happy clients</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative animate-banner-reveal">
            <div className="relative aspect-[4/5] sm:aspect-[5/5] rounded-[2.5rem] overflow-hidden luxury-shadow border-4 border-[#FAF7F2] luxury-shine">
              <img
                src={
                  heroBanner?.image ||
                  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85"
                }
                alt="Luxury floral bouquet arrangement"
                className="w-full h-full object-cover animate-ken-burns"
              />
            </div>
            <div className="hidden sm:block absolute -top-4 -right-4 bg-[#FAF7F2]/95 backdrop-blur-sm border border-[#E4DBD0] rounded-2xl px-4 py-3 luxury-shadow animate-float-slow-delayed">
              <p className="text-[10px] uppercase tracking-widest text-[#C98F88] font-semibold">
                Artisan Wrapped
              </p>
              <p className="font-serif text-base font-semibold text-[#2D221D]">
                French Linen &amp; Silk
              </p>
            </div>
            <div className="hidden sm:block absolute -bottom-5 -left-5 bg-[#FAF7F2]/95 backdrop-blur-sm border border-[#E4DBD0] rounded-2xl p-4 luxury-shadow max-w-[230px] animate-float-slow">
              <p className="text-[11px] uppercase tracking-widest text-[#7D937C] font-semibold">
                Morning Harvest
              </p>
              <p className="font-serif text-lg font-semibold text-[#2D221D] mt-0.5">
                Farm-to-Vase in 12 Hours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="border-b border-[#E4DBD0] bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Truck className="w-5 h-5 text-[#7D937C] shrink-0" />
            <span className="text-xs sm:text-sm text-[#5C4B43]">
              Chilled boutique couriers for peak petal freshness
            </span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Award className="w-5 h-5 text-[#7D937C] shrink-0" />
            <span className="text-xs sm:text-sm text-[#5C4B43]">
              Master florists crafting every stem by hand
            </span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#7D937C] shrink-0" />
            <span className="text-xs sm:text-sm text-[#5C4B43]">
              7-day freshness promise & complimentary note card
            </span>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
              Botanical Library
            </p>
            <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/flowers"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D221D] hover:text-[#7D937C] transition"
          >
            Explore all 10 categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group text-center hover:-translate-y-1.5 transition-transform duration-500 ease-out"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-[#F3EDE4] border border-[#E4DBD0] group-hover:border-[#C98F88] mb-3 luxury-shadow group-hover:luxury-shadow-hover transition-all duration-500 luxury-shine">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D221D] group-hover:text-[#7D937C] transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Selling Flowers */}
      <section className="bg-[#F3EDE4]/60 py-20 border-y border-[#E4DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
                Most Adored
              </p>
              <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
                Best Selling Flowers
              </h2>
            </div>
            <Link
              href="/shop?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D221D] hover:text-[#7D937C] transition"
            >
              View all best sellers <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Customize Your Bouquet Promo */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="group rounded-[2.5rem] bg-[#2D221D] text-[#FAF7F2] overflow-hidden grid grid-cols-1 lg:grid-cols-12 luxury-shadow hover:luxury-shadow-hover transition-shadow duration-500">
          <div className="lg:col-span-6 p-10 sm:p-14 flex flex-col justify-center space-y-6">
            <span className="inline-flex w-fit items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF7F2]/10 text-[#E8C5C0] text-xs uppercase tracking-widest">
              Bespoke Atelier Studio
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Customize Your Own Signature Bouquet
            </h2>
            <p className="text-[#FAF7F2]/80 text-sm sm:text-base leading-relaxed">
              Become your own floral designer. Choose your preferred blooms, stem count,
              palette, linen wrapping, silk ribbon, and a handwritten wax-sealed message
              card—with live pricing as you compose.
            </p>
            <ul className="space-y-2 text-sm text-[#FAF7F2]/85">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E8C5C0]" />
                Select from Roses, Peonies, Tulips, Lilies & Orchids
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E8C5C0]" />
                Artisanal linen, kraft, or velvet box wrapping
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E8C5C0]" />
                Complimentary personalized message card
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/customize"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#E8C5C0] text-[#2D221D] text-sm font-semibold hover:bg-[#FAF7F2] hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Start Designing</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[340px] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=1200&q=80"
              alt="Custom bouquet crafting"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        </div>
      </section>

      {/* Featured Flower Bouquets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
              Curated Elegance
            </p>
            <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
              Featured Flower Bouquets
            </h2>
          </div>
          <Link
            href="/bouquets"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D221D] hover:text-[#7D937C] transition"
          >
            Explore bouquet collection <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBouquets.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Seasonal Collection */}
      <section className="bg-[#E8C5C0]/20 py-20 border-y border-[#E4DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
                Peak Harvest
              </p>
              <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
                Seasonal Collection
              </h2>
            </div>
            <Link
              href="/shop?category=Seasonal+Flowers"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D221D] hover:text-[#7D937C] transition"
            >
              Shop seasonal blooms <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalCollection.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Flowers for Every Occasion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            Thoughtful Gifting
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
            Flowers for Every Occasion
          </h2>
          <p className="text-sm text-[#5C4B43] mt-2">
            From intimate milestones to grand celebrations, find stems tailored to the moment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OCCASIONS.map((occ) => (
            <Link
              key={occ.name}
              href={`/shop?occasion=${encodeURIComponent(occ.name)}`}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden luxury-shadow hover:luxury-shadow-hover hover:-translate-y-1.5 transition-all duration-500 ease-out luxury-shine"
            >
              <img
                src={occ.image}
                alt={occ.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D221D]/85 via-[#2D221D]/20 to-transparent group-hover:from-[#2D221D]/90 transition-colors duration-500" />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2] transform group-hover:-translate-y-1 transition-transform duration-300">
                <h3 className="font-serif text-2xl font-semibold flex items-center justify-between">
                  <span>{occ.name}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-[#E8C5C0]" />
                </h3>
                <p className="text-xs text-[#FAF7F2]/80 mt-1">{occ.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-[#F3EDE4] py-20 border-t border-[#E4DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
              Client Stories
            </p>
            <h2 className="font-serif text-4xl font-semibold text-[#2D221D] mt-1">
              Kind Words From Our Patrons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-[#FAF7F2] rounded-3xl p-8 border border-[#E4DBD0] luxury-shadow hover:luxury-shadow-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D8A39D] text-[#D8A39D]"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#5C4B43] leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#2D221D]">{t.name}</p>
                  <p className="text-xs text-[#8A7970]">{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterBox />
    </div>
  );
}
