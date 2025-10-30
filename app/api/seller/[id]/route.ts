import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// ✅ PUT: แก้ไขชื่อแม่ค้า
export async function PUT(req: Request, { params }:  { params: Promise<{ id: string }> }) {
  try {
    const id = Number((await params).id);
    const { name } = await req.json();

    if (isNaN(id) || !name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const updatedSeller = await prisma.seller.update({
      where: { id },
      data: { name: name.trim() },
    });

    return NextResponse.json(updatedSeller);
  } catch (error: any) {
    console.error("❌ PUT /api/sellers/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to update seller" },
      { status: 500 }
    );
  }
}

// ✅ DELETE: ลบแม่ค้า
export async function DELETE(_: Request, { params }:  { params: Promise<{ id: string }> }) {
  try {
    const id = Number((await params).id);

    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid seller ID" }, { status: 400 });
    }

    await prisma.seller.delete({ where: { id } });

    return NextResponse.json({ message: "✅ Seller deleted successfully" });
  } catch (error: any) {
    console.error("❌ DELETE /api/sellers/[id] error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete seller" },
      { status: 500 }
    );
  }
}
