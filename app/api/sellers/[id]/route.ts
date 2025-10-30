import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: Request,
 { params }: { params: Promise<{ id: string }> }
) {
  try {
    const id = Number((await params).id);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid seller ID" }, { status: 400 });
    }

    // 🔍 ดึงแม่ค้าพร้อมสินค้า
    const seller = await prisma.seller.findUnique({
      where: { id },
      include: {
        products: {
          include: {
            orderItems: {
              include: {
                order: true,
              },
            },
          },
        },
      },
    });

    if (!seller) {
      return NextResponse.json({ error: "Seller not found" }, { status: 404 });
    }

    // 🧾 รวมรายการออเดอร์จากสินค้าทั้งหมดของแม่ค้า
    const ordersMap = new Map<number, { id: number; createdAt: Date; total: number }>();

    for (const product of seller.products) {
      for (const item of product.orderItems) {
        const order = item.order;
        if (!order) continue;

        if (!ordersMap.has(order.id)) {
          ordersMap.set(order.id, {
            id: order.id,
            createdAt: order.createdAt,
            total: 0,
          });
        }

        const orderData = ordersMap.get(order.id)!;
        orderData.total += Number(item.price ?? 0) * Number(item.quantity ?? 0);
      }
    }

    const formattedSeller = {
      id: seller.id,
      name: seller.name,
      products: seller.products.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
      })),
      orders: Array.from(ordersMap.values()),
    };

    return NextResponse.json(formattedSeller);
  } catch (error) {
    console.error("❌ GET /api/sellers/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch seller detail" },
      { status: 500 }
    );
  }
}
