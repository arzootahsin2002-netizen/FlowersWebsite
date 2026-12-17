import React from "react";

export default function PolicyLayout({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="bg-white rounded-[2.5rem] border border-[#E4DBD0] p-8 sm:p-14 luxury-shadow space-y-8">
        <div className="border-b border-[#E4DBD0] pb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7D937C] font-semibold">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#2D221D] mt-2">
            {title}
          </h1>
          <p className="text-xs text-[#8A7970] mt-2">Last updated: {updated}</p>
        </div>
        <div className="space-y-6 text-sm sm:text-base text-[#5C4B43] leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
