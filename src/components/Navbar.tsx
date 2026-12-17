"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Flower2,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  Sparkles,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/flowers", label: "Flowers" },
  { href: "/bouquets", label: "Bouquets" },
  { href: "/shop?occasion=Anniversary", label: "Occasions" },
  { href: "/customize", label: "Customize" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlist, user } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Announcement Bar */}
      <div className="bg-[#2D221D] text-[#FAF7F2] text-xs tracking-wide py-2 px-4 text-center">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#E8C5C0] animate-pulse-soft" />
          <span>
            Complimentary Same-Day Delivery on Orders Above ₹1,999 · Use Code{" "}
            <strong className="text-[#E8C5C0] font-semibold">FLEUR10</strong> for 10% Off
          </span>
        </span>
      </div>

      {/* Main Navigation */}
      <nav className="bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E4DBD0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-full text-[#2D221D] hover:bg-[#F3EDE4] transition"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-full bg-[#F3EDE4] border border-[#E4DBD0] flex items-center justify-center group-hover:bg-[#E8C5C0]/40 transition">
              <Flower2 className="w-5 h-5 text-[#7D937C]" />
            </div>
            <div className="leading-tight">
              <span className="font-serif text-2xl font-semibold tracking-tight text-[#2D221D] block">
                De Flora
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#8A7970] block">
                Botanical Boutique
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.split("?")[0]);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors relative py-1 ${
                    active
                      ? "text-[#2D221D] font-semibold"
                      : "text-[#5C4B43] hover:text-[#2D221D]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#7D937C] rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search flowers"
              className="p-2.5 rounded-full text-[#2D221D] hover:bg-[#F3EDE4] transition"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/account?tab=wishlist"
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full text-[#2D221D] hover:bg-[#F3EDE4] transition"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D8A39D] text-[#2D221D] text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/cart"
              aria-label="Shopping Bag"
              className="relative p-2.5 rounded-full text-[#2D221D] hover:bg-[#F3EDE4] transition"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#7D937C] text-[#FAF7F2] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              href={user?.role === "admin" ? "/admin" : "/account"}
              aria-label="Account"
              className="hidden sm:inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full border border-[#E4DBD0] bg-[#F3EDE4]/70 hover:bg-[#F3EDE4] text-xs font-medium text-[#2D221D] transition"
            >
              <User className="w-4 h-4 text-[#7D937C]" />
              <span>{user ? user.name.split(" ")[0] : "Sign In"}</span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 animate-fade-in">
            <form
              onSubmit={handleSearch}
              className="max-w-2xl mx-auto flex items-center gap-2 bg-white border border-[#E4DBD0] rounded-full px-4 py-2 shadow-sm"
            >
              <Search className="w-4 h-4 text-[#8A7970]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roses, peonies, anniversary bouquets, orchids..."
                className="flex-1 bg-transparent text-sm text-[#2D221D] placeholder:text-[#8A7970] focus:outline-none"
                autoFocus
              />
              <button
                type="submit"
                className="px-4 py-1.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-xs font-medium hover:bg-[#5C4B43] transition"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E4DBD0] bg-[#FAF7F2] px-6 py-5 space-y-3 animate-fade-in">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-base font-medium text-[#2D221D] border-b border-[#E4DBD0]/60"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 flex items-center gap-3">
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium"
              >
                {user ? "My Account" : "Sign In / Register"}
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-full border border-[#2D221D] text-[#2D221D] text-sm font-medium"
                >
                  Admin Panel
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
