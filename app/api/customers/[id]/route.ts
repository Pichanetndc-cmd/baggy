import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // ตรวจว่ามี email ซ้ำไหม
    const existing = await prisma.customer.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    // ✅ เข้ารหัสรหัสผ่านก่อนบันทึก
    const hashedPassword = await bcrypt.hash(password, 10);

    const customer = await prisma.customer.create({
      data: { name, email, password: hashedPassword },
    });

    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    console.error("❌ Failed to add customer:", error);
    return NextResponse.json({ error: "Failed to add customer" }, { status: 500 });
  }
}
