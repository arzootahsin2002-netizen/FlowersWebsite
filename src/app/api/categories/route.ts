import { NextRequest, NextResponse } from "next/server";
import { createCategory, deleteCategory, getCategories, getProducts } from "@/lib/store";
import { getSession } from "@/lib/auth";

export async function GET() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);
  const enriched = categories.map((c) => ({
    ...c,
    productCount: products.filter((p) => p.category.toLowerCase() === c.name.toLowerCase()).length,
  }));
  return NextResponse.json({ categories: enriched });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const body = await req.json();
  const slug = String(body.name || "category")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  const cat = await createCategory({
    id: `cat-${Date.now()}`,
    slug,
    name: body.name,
    description: body.description || "",
    image:
      body.image ||
      "https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80",
    featured: Boolean(body.featured),
  });
  return NextResponse.json({ category: cat }, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });
  const ok = await deleteCategory(id);
  return NextResponse.json({ success: ok });
}
