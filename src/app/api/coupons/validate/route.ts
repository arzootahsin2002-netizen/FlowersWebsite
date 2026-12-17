import { NextRequest, NextResponse } from "next/server";
import { getCoupons } from "@/lib/store";

export async function POST(req: NextRequest) {
  const { code, subtotal } = await req.json();
  const normalized = String(code || "").trim().toUpperCase();
  const coupons = await getCoupons();
  const match = coupons.find((c) => c.code === normalized && c.active);

  if (!match) {
    return NextResponse.json({ error: "Invalid or expired coupon code" }, { status: 404 });
  }
  if (Number(subtotal) < match.minOrder) {
    return NextResponse.json(
      { error: `Minimum order of ₹${match.minOrder.toLocaleString("en-IN")} required` },
      { status: 400 }
    );
  }

  const discount =
    match.discountType === "percentage"
      ? Math.round((Number(subtotal) * match.discountValue) / 100)
      : match.discountValue;

  return NextResponse.json({
    coupon: match,
    discount,
  });
}
