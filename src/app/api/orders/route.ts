import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createOrder, getOrders } from "@/lib/store";
import { Order } from "@/lib/types";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const orders =
    session.role === "admin" ? await getOrders() : await getOrders(session.userId);
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();

    const orderNumber = `AF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      userId: session?.userId,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      shippingAddress: body.shippingAddress,
      items: body.items || [],
      subtotal: Number(body.subtotal || 0),
      deliveryCharge: Number(body.deliveryCharge || 0),
      discount: Number(body.discount || 0),
      couponCode: body.couponCode || undefined,
      total: Number(body.total || 0),
      paymentMethod: body.paymentMethod === "cod" ? "cod" : "razorpay",
      paymentStatus:
        body.paymentMethod === "razorpay" && body.razorpayPaymentId ? "Paid" : "Pending",
      razorpayOrderId: body.razorpayOrderId,
      razorpayPaymentId: body.razorpayPaymentId,
      orderStatus: "Confirmed",
      deliveryDate: body.deliveryDate,
      giftMessage: body.giftMessage,
      createdAt: new Date().toISOString(),
    };

    const created = await createOrder(newOrder);
    return NextResponse.json({ order: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
