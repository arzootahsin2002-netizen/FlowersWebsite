import { NextRequest, NextResponse } from "next/server";
import { createProduct, getProducts } from "@/lib/store";
import { getSession } from "@/lib/auth";
import { Product } from "@/lib/types";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const bouquetCategory = searchParams.get("bouquetCategory");
    const color = searchParams.get("color");
    const occasion = searchParams.get("occasion");
    const search = searchParams.get("search");
    const type = searchParams.get("type");
    const minPrice = Number(searchParams.get("minPrice") || 0);
    const maxPrice = Number(searchParams.get("maxPrice") || 999999);
    const sort = searchParams.get("sort") || "popular";

    let items = await getProducts();

    if (category && category !== "All") {
      items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (bouquetCategory && bouquetCategory !== "All") {
      items = items.filter(
        (p) => p.bouquetCategory?.toLowerCase() === bouquetCategory.toLowerCase()
      );
    }
    if (type && type !== "All") {
      items = items.filter((p) => p.type === type);
    }
    if (color && color !== "All") {
      items = items.filter((p) =>
        p.colors.some((c) => c.toLowerCase().includes(color.toLowerCase()))
      );
    }
    if (occasion && occasion !== "All") {
      items = items.filter((p) =>
        p.occasions.some((o) => o.toLowerCase() === occasion.toLowerCase())
      );
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.occasions.some((o) => o.toLowerCase().includes(q))
      );
    }

    items = items.filter((p) => {
      const effective = p.discountPrice ?? p.price;
      return effective >= minPrice && effective <= maxPrice;
    });

    if (sort === "price-asc") {
      items.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sort === "price-desc") {
      items.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sort === "newest") {
      items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      items.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return NextResponse.json({ products: items });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to load products" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }
    const body = await req.json();
    const id = `prod-${Date.now()}`;
    const slug =
      body.slug ||
      String(body.name || "product")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
        "-" +
        Date.now().toString().slice(-4);

    const newProduct: Product = {
      id,
      slug,
      name: body.name,
      type: body.type || "bouquet",
      category: body.category || "Roses",
      bouquetCategory: body.bouquetCategory,
      price: Number(body.price),
      discountPrice: body.discountPrice ? Number(body.discountPrice) : undefined,
      badge: body.badge,
      shortDescription: body.shortDescription || "",
      description: body.description || body.shortDescription || "",
      images: body.images?.length
        ? body.images
        : ["https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80"],
      colors: body.colors?.length ? body.colors : ["Blush Pink", "Ivory White"],
      occasions: body.occasions?.length ? body.occasions : ["Birthday", "Anniversary"],
      rating: 5.0,
      reviewCount: 0,
      stock: Number(body.stock ?? 20),
      inStock: Number(body.stock ?? 20) > 0,
      isBestSeller: Boolean(body.isBestSeller),
      isFeatured: Boolean(body.isFeatured),
      isSeasonal: Boolean(body.isSeasonal),
      specifications: body.specifications || {
        stemCount: "15–20 Stems",
        stemLength: "50 cm",
        vaseLife: "7–10 Days",
        fragrance: "Fresh Floral",
      },
      reviews: [],
      createdAt: new Date().toISOString(),
    };

    const created = await createProduct(newProduct);
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
