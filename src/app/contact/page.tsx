"use client";

import React, { useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Message received! Our floral concierge will reply within 2 hours.");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
          Floral Concierge
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
          Contact Us
        </h1>
        <p className="text-sm text-[#5C4B43] mt-2">
          For bespoke wedding installations, corporate gifting, or same-day delivery
          inquiries, our studio team is delighted to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-6 luxury-shadow">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-[#7D937C] shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#2D221D]">
                  Flagship Atelier
                </h2>
                <p className="text-sm text-[#5C4B43] mt-1">
                  14, Pali Hill, Bandra West, Mumbai, Maharashtra 400050
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-[#7D937C] shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#2D221D]">Phone</h2>
                <p className="text-sm text-[#5C4B43] mt-1">+91 22 4890 3210</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-[#7D937C] shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#2D221D]">Email</h2>
                <p className="text-sm text-[#5C4B43] mt-1">concierge@deflora.in</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-[#7D937C] shrink-0 mt-1" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#2D221D]">
                  Studio Hours
                </h2>
                <p className="text-sm text-[#5C4B43] mt-1">
                  Monday – Sunday: 8:00 AM to 9:00 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-3xl border border-[#E4DBD0] p-8 space-y-4 luxury-shadow"
        >
          <h2 className="font-serif text-2xl font-semibold text-[#2D221D]">
            Send an Inquiry
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
            />
          </div>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject (e.g., Wedding Inquiry, Custom Order)"
            className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
          />
          <textarea
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your occasion or question..."
            className="w-full rounded-xl border border-[#E4DBD0] bg-[#FAF7F2] px-4 py-3 text-sm"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2D221D] text-[#FAF7F2] text-sm font-medium hover:bg-[#7D937C] transition"
          >
            <Send className="w-4 h-4" /> Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
