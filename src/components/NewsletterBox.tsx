"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function NewsletterBox() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Welcome to De Flora! Check your inbox for code FLEUR10.");
    setEmail("");
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      <div className="rounded-[2.5rem] bg-[#FAF7F2] border border-[#E4DBD0] p-10 sm:p-14 text-center luxury-shadow">
        <div className="w-12 h-12 rounded-full bg-[#E8C5C0]/35 flex items-center justify-center mx-auto mb-4">
          <Mail className="w-5 h-5 text-[#2D221D]" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D221D]">
          Join the Atelier Journal
        </h2>
        <p className="text-sm text-[#5C4B43] max-w-lg mx-auto mt-2 mb-7">
          Receive seasonal harvest notes, floral care rituals, and early access to
          limited-edition arrangements.
        </p>
        <form
          onSubmit={submit}
          className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 rounded-full border border-[#E4DBD0] bg-white px-5 py-3 text-sm text-[#2D221D] placeholder:text-[#8A7970] focus:outline-none focus:border-[#7D937C]"
          />
          <button
            type="submit"
            className="px-7 py-3 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
