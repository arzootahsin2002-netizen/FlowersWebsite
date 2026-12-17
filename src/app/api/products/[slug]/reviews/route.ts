import { NextRequest, NextResponse } from "next/server";
import { addProductReview } from "@/lib/store";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { userName, rating, comment } = await req.json();
    if (!userName || !comment || !rating) {
      return NextResponse.json({ error: "All review fields are required" }, { status: 400 });
    }
    const updated = await addProductReview(slug, {
      id: `rev-${Date.now()}`,
      userName: String(userName).trim(),
      rating: Math.min(5, Math.max(1, Number(rating))),
      comment: String(comment).trim(),
      date: new Date().toISOString().split("T")[0],
      approved: true,
    });
    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json({ product: updated }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
