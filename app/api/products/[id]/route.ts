import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// ✅ GET product by id
export async function GET(req: Request, { params }:  { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const product = await prisma.product.findUnique({
    where: { id },
    include: { seller: true },
  });

  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(product);
}

// ✅ UPDATE product
export async function PUT(req: Request, { params }:  { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  try {
    const formData = await req.formData();
    const name = formData.get("name")?.toString().trim();
    const price = parseFloat(formData.get("price")?.toString() || "");
    const sellerId = formData.get("sellerId")?.toString();
    const image = formData.get("image") as File | null;

    if (!name || isNaN(price)) {
      return NextResponse.json({ error: "Missing name or price" }, { status: 400 });
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name,
        price,
        sellerId: sellerId ? Number(sellerId) : null,
        ...(image ? { imageUrl: `/uploads/${image.name}` } : {}), // optional
      },
    });

    return NextResponse.json(updated);
  } catch (err: any) {
    console.error("❌ PUT /api/products/[id] error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// ✅ DELETE product
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (isNaN(id)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (err: any) {
    console.error("❌ DELETE /api/products/[id] error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
