import { connectDB } from "@/lib/db";
import Order from "@/models/Order";

// ✅ GET → for admin dashboard
export async function GET() {
  try {
    await connectDB();

    const orders = await Order.find().sort({ createdAt: -1 });

    return Response.json(orders || []);
  } catch (err) {
    console.error("GET ERROR:", err);
    return new Response(JSON.stringify([]), { status: 500 });
  }
}

// ✅ POST → for saving order
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const order = await Order.create({
      userId: body.userId,
      items: body.items,
      total: body.total,
      paymentId: body.paymentId,
    });

    return Response.json({ success: true, order });
  } catch (err) {
    console.error("POST ERROR:", err);
    return Response.json({ success: false });
  }
}