import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const customerId = parseInt((await params).id);

    if (isNaN(customerId)) {
      return NextResponse.json({ error: "Invalid customer ID" }, { status: 400 });
    }

    // ✅ ดึงข้อมูลคำสั่งซื้อของลูกค้าคนนี้
    const orders = await prisma.order.findMany({
      where: { customerId },
      include: {
        orderItems: {
          include: {
            product: {
              include: { seller: true },
            },
          },
        },
      },
      orderBy: { id: "desc" },
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("❌ Error fetching customer orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch customer orders" },
      { status: 500 }
    );
  }
}
