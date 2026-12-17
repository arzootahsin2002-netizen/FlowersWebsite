"use client";

import React, { useMemo, useState } from "react";
import { Check, ShoppingBag, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useRouter } from "next/navigation";

const FLOWER_OPTIONS = [
  {
    name: "Ecuadorian Roses",
    pricePerStem: 110,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Dutch Tulips",
    pricePerStem: 130,
    image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Seasonal Peonies",
    pricePerStem: 210,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Oriental Lilies",
    pricePerStem: 160,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Phalaenopsis Orchids",
    pricePerStem: 240,
    image: "/images/housewarming-orchid.jpg",
  },
  {
    name: "Sunflowers",
    pricePerStem: 95,
    image: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=900&q=80",
  },
];

const COLOR_PALETTES = [
  { name: "Blush Pink", hex: "#E8C5C0" },
  { name: "Ivory Cream", hex: "#F5EFE6" },
  { name: "Crimson Velvet", hex: "#8B2635" },
  { name: "Champagne Peach", hex: "#ECC8B4" },
  { name: "Sunlit Gold", hex: "#E4B94E" },
  { name: "Lavender Mist", hex: "#C8B8D6" },
];

const STEM_COUNTS = [10, 15, 24, 36, 50];

const WRAPPINGS = [
  { name: "Raw French Linen", price: 250 },
  { name: "Artisanal Kraft & Tissue", price: 150 },
  { name: "Blush Matte Silk Paper", price: 300 },
  { name: "Signature Cream Hatbox", price: 650 },
];

const RIBBONS = [
  { name: "Hand-Dyed Silk Ribbon", price: 120 },
  { name: "Satin Grosgrain", price: 80 },
  { name: "Velvet Burgundy Tie", price: 150 },
  { name: "Natural Twine", price: 0 },
];

const DECORATIVE_ELEMENTS = [
  { name: "Silver Dollar Eucalyptus", price: 220 },
  { name: "Baby's Breath Cloud", price: 180 },
  { name: "Olive Branches & Waxflower", price: 260 },
  { name: "Gold Leaf & Pearl Pins", price: 320 },
  { name: "None (Pure Stems)", price: 0 },
];

export default function CustomizeBouquetPage() {
  const { addToCart } = useStore();
  const router = useRouter();

  const [flower, setFlower] = useState(FLOWER_OPTIONS[0]);
  const [color, setColor] = useState(COLOR_PALETTES[0].name);
  const [stemCount, setStemCount] = useState(24);
  const [wrapping, setWrapping] = useState(WRAPPINGS[0]);
  const [ribbon, setRibbon] = useState(RIBBONS[0]);
  const [decor, setDecor] = useState(DECORATIVE_ELEMENTS[0]);
  const [messageCard, setMessageCard] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");

  const totalPrice = useMemo(() => {
    const stemsCost = flower.pricePerStem * stemCount;
    return stemsCost + wrapping.price + ribbon.price + decor.price;
  }, [flower, stemCount, wrapping, ribbon, decor]);

  const handleAddCustomBouquet = () => {
    addToCart({
      id: `custom-${Date.now()}`,
      productId: `custom-${flower.name.toLowerCase().replace(/\s+/g, "-")}`,
      name: `Bespoke ${stemCount}-Stem ${flower.name} Bouquet`,
      slug: "customize",
      image: flower.image,
      price: totalPrice,
      quantity: 1,
      color,
      deliveryDate: deliveryDate || undefined,
      isCustom: true,
      customDetails: {
        flowerType: flower.name,
        color,
        stemCount,
        wrapping: wrapping.name,
        ribbon: ribbon.name,
        decorativeElement: decor.name,
        messageCard: messageCard.trim() || "Complimentary Atelier Note Card",
      },
    });
    router.push("/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EDE4] text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          Bespoke Floral Studio
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-3">
          Customize Your Bouquet
        </h1>
        <p className="text-sm sm:text-base text-[#5C4B43] mt-2">
          Compose every detail from stem variety to linen wrapping, and watch your
          bespoke arrangement price update live.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Interactive Builder Controls */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. Flower Type */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 luxury-shadow">
            <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-4">
              1. Select Preferred Flower
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {FLOWER_OPTIONS.map((f) => {
                const active = f.name === flower.name;
                return (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setFlower(f)}
                    className={`text-left rounded-2xl border p-3 transition ${
                      active
                        ? "border-[#2D221D] bg-[#FAF7F2] ring-1 ring-[#2D221D]"
                        : "border-[#E4DBD0] hover:border-[#2D221D]/40"
                    }`}
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2.5 bg-[#F3EDE4]">
                      <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="font-medium text-sm text-[#2D221D]">{f.name}</p>
                    <p className="text-xs text-[#7D937C]">₹{f.pricePerStem} / stem</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Flower Colour & Stem Count */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 luxury-shadow space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-4">
                2. Choose Flower Colour
              </h2>
              <div className="flex flex-wrap gap-3">
                {COLOR_PALETTES.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border text-xs font-medium transition ${
                      color === c.name
                        ? "border-[#2D221D] bg-[#2D221D] text-[#FAF7F2]"
                        : "border-[#E4DBD0] bg-[#FAF7F2] text-[#2D221D]"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-4">
                3. Number of Stems
              </h2>
              <div className="grid grid-cols-5 gap-2.5">
                {STEM_COUNTS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setStemCount(count)}
                    className={`py-3 rounded-2xl border text-sm font-semibold transition ${
                      stemCount === count
                        ? "bg-[#2D221D] text-[#FAF7F2] border-[#2D221D]"
                        : "bg-[#FAF7F2] text-[#2D221D] border-[#E4DBD0] hover:border-[#2D221D]/40"
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Wrapping, Ribbon, Decor */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 luxury-shadow space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-3">
                4. Wrapping Paper & Vessel
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WRAPPINGS.map((w) => (
                  <button
                    key={w.name}
                    type="button"
                    onClick={() => setWrapping(w)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-sm transition ${
                      wrapping.name === w.name
                        ? "border-[#2D221D] bg-[#F3EDE4] font-semibold"
                        : "border-[#E4DBD0] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <span>{w.name}</span>
                    <span className="text-xs text-[#7D937C]">+₹{w.price}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-3">
                5. Silk Ribbon & Finish
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RIBBONS.map((r) => (
                  <button
                    key={r.name}
                    type="button"
                    onClick={() => setRibbon(r)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-sm transition ${
                      ribbon.name === r.name
                        ? "border-[#2D221D] bg-[#F3EDE4] font-semibold"
                        : "border-[#E4DBD0] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <span>{r.name}</span>
                    <span className="text-xs text-[#7D937C]">
                      {r.price === 0 ? "Included" : `+₹${r.price}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D221D] mb-3">
                6. Decorative Foliage & Accents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DECORATIVE_ELEMENTS.map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => setDecor(d)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-sm transition ${
                      decor.name === d.name
                        ? "border-[#2D221D] bg-[#F3EDE4] font-semibold"
                        : "border-[#E4DBD0] hover:bg-[#FAF7F2]"
                    }`}
                  >
                    <span>{d.name}</span>
                    <span className="text-xs text-[#7D937C]">
                      {d.price === 0 ? "Included" : `+₹${d.price}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Personalized Message & Delivery Date */}
          <section className="bg-white rounded-3xl border border-[#E4DBD0] p-6 sm:p-8 luxury-shadow space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
              7. Personalized Message Card
            </h2>
            <textarea
              rows={3}
              value={messageCard}
              onChange={(e) => setMessageCard(e.target.value)}
              placeholder="Write your heartfelt note here — handwritten on cotton cardstock with a wax seal..."
              className="w-full rounded-2xl border border-[#E4DBD0] bg-[#FAF7F2] p-4 text-sm text-[#2D221D] focus:outline-none focus:border-[#7D937C]"
            />
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#8A7970] mb-1.5">
                Preferred Delivery Date (Optional)
              </label>
              <input
                type="date"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#2D221D]"
              />
            </div>
          </section>
        </div>

        {/* Right: Live Preview & Price Summary */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="bg-white rounded-[2rem] border border-[#E4DBD0] overflow-hidden luxury-shadow">
            <div className="aspect-[4/3] bg-[#F3EDE4] relative">
              <img
                src={flower.image}
                alt={flower.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 backdrop-blur-sm rounded-2xl p-4 border border-[#E4DBD0]">
                <p className="text-[11px] uppercase tracking-widest text-[#7D937C] font-semibold">
                  Your Bespoke Preview
                </p>
                <p className="font-serif text-xl font-semibold text-[#2D221D]">
                  {stemCount} {color} {flower.name}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="space-y-2.5 text-sm text-[#5C4B43] border-b border-[#E4DBD0] pb-4">
                <div className="flex justify-between">
                  <span>
                    {stemCount} × {flower.name} ({color})
                  </span>
                  <span className="font-medium text-[#2D221D]">
                    ₹{(flower.pricePerStem * stemCount).toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{wrapping.name}</span>
                  <span className="font-medium text-[#2D221D]">₹{wrapping.price}</span>
                </div>
                <div className="flex justify-between">
                  <span>{ribbon.name}</span>
                  <span className="font-medium text-[#2D221D]">
                    {ribbon.price === 0 ? "Free" : `₹${ribbon.price}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{decor.name}</span>
                  <span className="font-medium text-[#2D221D]">
                    {decor.price === 0 ? "Included" : `₹${decor.price}`}
                  </span>
                </div>
                <div className="flex justify-between text-[#7D937C]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" /> Wax-Sealed Message Card
                  </span>
                  <span>Complimentary</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <span className="text-sm font-medium text-[#5C4B43]">Estimated Total</span>
                <span className="font-serif text-3xl font-semibold text-[#2D221D]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddCustomBouquet}
                className="w-full py-4 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Add Customized Bouquet to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
