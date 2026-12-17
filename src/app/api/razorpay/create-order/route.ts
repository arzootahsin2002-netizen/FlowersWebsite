import { NextRequest, NextResponse } from "next/server";
import { getRazorpayClient, isRazorpayConfigured } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const { amount } = await req.json();
    const amountInPaise = Math.round(Number(amount) * 100);

    const client = getRazorpayClient();
    if (!client || !isRazorpayConfigured()) {
      return NextResponse.json({
        demoMode: true,
        orderId: `order_demo_${Date.now()}`,
        amount: amountInPaise,
        currency: "INR",
      });
    }

    const order = await client.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    });

    return NextResponse.json({
      demoMode: false,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Razorpay create-order error:", error);
    return NextResponse.json({ error: "Failed to initiate payment" }, { status: 500 });
  }
}
