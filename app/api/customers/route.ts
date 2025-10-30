import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const customers = await prisma.customer.findMany({
      orderBy: { id: "asc" },
    });
    return NextResponse.json(customers);
  } catch (error) {
    console.error("❌ GET /api/customers error:", error);
    return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const existing = await prisma.customer.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already exists" }, { status: 409 });
    }

    const customer = await prisma.customer.create({
      data: { name, email, password },
    });

    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    console.error("❌ POST /api/customers error:", error);
    return NextResponse.json({ error: "Failed to add customer" }, { status: 500 });
  }
}
