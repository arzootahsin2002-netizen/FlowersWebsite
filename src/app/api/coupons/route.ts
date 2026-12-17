import { NextRequest, NextResponse } from "next/server";
import { createCoupon, deleteCoupon, getCoupons } from "@/lib/store";
import { getSession } from "@/lib/auth";

export async function GET() {
  const coupons = await getCoupons();
  return NextResponse.json({ coupons });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const body = await req.json();
  const coupon = await createCoupon({
    id: `coup-${Date.now()}`,
    code: String(body.code).toUpperCase().trim(),
    discountType: body.discountType === "fixed" ? "fixed" : "percentage",
    discountValue: Number(body.discountValue),
    minOrder: Number(body.minOrder || 0),
    active: body.active !== false,
    description: body.description || "",
    expiresAt: body.expiresAt || "2027-12-31",
  });
  return NextResponse.json({ coupon }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  const ok = await deleteCoupon(id);
  return NextResponse.json({ success: ok });
}
