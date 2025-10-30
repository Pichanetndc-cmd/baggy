import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

// ✅ GET: ดึงรายชื่อแม่ค้าทั้งหมด
export async function GET() {
  try {
    const sellers = await prisma.seller.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(sellers);
  } catch (error) {
    console.error("❌ GET /api/sellers error:", error);
    return NextResponse.json(
      { error: "Failed to fetch sellers" },
      { status: 500 }
    );
  }
}

// ✅ POST: เพิ่มแม่ค้าคนใหม่
export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

       const hashed = await bcrypt.hash(password, 10);

    // ตรวจซ้ำไม่ให้ชื่อแม่ค้าซ้ำกัน
    const existing = await prisma.seller.findFirst({
      where: { name: name.trim() },
    });
    if (existing) {
      return NextResponse.json(
        { error: "This seller already exists" },
        { status: 409 }
      );
    }

    const seller = await prisma.seller.create({
      data: { name: name.trim(), email: email.trim(), password: hashed },
    });

    return NextResponse.json(seller, { status: 201 });
  } catch (error) {
    console.error("❌ POST /api/sellers error:", error);
    return NextResponse.json(
      { error: "Failed to create seller" },
      { status: 500 }
    );
  }
}
