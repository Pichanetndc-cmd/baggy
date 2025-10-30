import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// ✅ GET: ดึงออเดอร์ทั้งหมด หรือกรองตามชื่อแม่ค้า
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const sellerName = searchParams.get("sellerName");

    let orders;

    if (sellerName) {
      orders = await prisma.order.findMany({
        where: {
          orderItems: {
            some: {
              product: {
                seller: {
                  name: { contains: sellerName.trim() },
                },
              },
            },
          },
        },
        include: {
          customer: true,
          orderItems: {
            include: { product: { include: { seller: true } } },
          },
        },
        orderBy: { id: "desc" },
      });
    } else {
      orders = await prisma.order.findMany({
        include: {
          customer: true,
          orderItems: {
            include: { product: { include: { seller: true } } },
          },
        },
        orderBy: { id: "desc" },
      });
    }

    return NextResponse.json(orders);
  } catch (error) {
    console.error("❌ GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// ✅ POST: สร้างคำสั่งซื้อใหม่
export async function POST(req: Request) {
  try {
    const { customerId, items } = await req.json();

    // ตรวจสอบข้อมูลให้ครบ
    if (!customerId || !items || items.length === 0) {
      return NextResponse.json(
        { error: "ข้อมูลไม่ครบถ้วน" },
        { status: 400 }
      );
    }

    // ตรวจสอบว่ามีลูกค้าจริงไหม
    const customer = await prisma.customer.findUnique({
      where: { id: Number(customerId) },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "ไม่พบบัญชีลูกค้า" },
        { status: 400 }
      );
    }

    // ✅ สร้างออเดอร์ใหม่พร้อมสินค้า
    const order = await prisma.order.create({
      data: {
        customerId: Number(customerId),
        orderItems: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
      include: {
        customer: true,
        orderItems: {
          include: { product: { include: { seller: true } } },
        },
      },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("❌ POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
