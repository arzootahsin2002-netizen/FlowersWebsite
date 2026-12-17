import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import {
  getBanners,
  getCategories,
  getCoupons,
  getOrders,
  getProducts,
  getUsers,
  toggleReviewApproval,
  updateBanner,
} from "@/lib/store";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const [products, categories, orders, users, coupons, banners] = await Promise.all([
    getProducts(),
    getCategories(),
    getOrders(),
    getUsers(),
    getCoupons(),
    getBanners(),
  ]);

  const totalRevenue = orders
    .filter((o) => o.orderStatus !== "Cancelled")
    .reduce((sum, o) => sum + o.total, 0);

  const lowStockCount = products.filter((p) => p.stock <= 15).length;

  const reviews = products.flatMap((p) =>
    p.reviews.map((r) => ({
      ...r,
      productId: p.id,
      productName: p.name,
    }))
  );

  const safeUsers = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    phone: u.phone,
    role: u.role,
    createdAt: u.createdAt,
  }));

  return NextResponse.json({
    stats: {
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalCustomers: users.filter((u) => u.role === "customer").length,
      lowStockCount,
    },
    products,
    categories,
    orders,
    users: safeUsers,
    coupons,
    banners,
    reviews,
  });
}

export async function PATCH(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const body = await req.json();
  if (body.type === "banner") {
    const updated = await updateBanner(body.id, body.data);
    return NextResponse.json({ banner: updated });
  }
  if (body.type === "review") {
    const ok = await toggleReviewApproval(body.productId, body.reviewId, body.approved);
    return NextResponse.json({ success: ok });
  }
  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
