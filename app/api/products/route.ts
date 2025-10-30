import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { writeFile } from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(products); // ✅ ต้องส่ง array จริงๆ
  } catch (error) {
    console.error("❌ GET /api/products error:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const price = parseFloat(formData.get("price") as string);
    const sellerId = formData.get("sellerId") ? parseInt(formData.get("sellerId") as string) : null;
    const image = formData.get("image") as File | null;

    let imageUrl: string | null = null;

    if (image) {
      // สร้าง path สำหรับบันทึกไฟล์
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `${Date.now()}-${image.name}`;
      const filepath = path.join(process.cwd(), "public", "uploads", filename);

      // เขียนไฟล์ลง local
      await writeFile(filepath, buffer);

      imageUrl = `/uploads/${filename}`;
    }

    const product = await prisma.product.create({
      data: {
        name,
        price,
        sellerId,
        imageUrl,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("❌ Error uploading product:", error);
    return NextResponse.json({ error: "Failed to upload product" }, { status: 500 });
  }
}