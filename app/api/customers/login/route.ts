import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretkey";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 🔍 ตรวจสอบว่าผู้ใช้มีอยู่หรือไม่
    const user = await prisma.customer.findUnique({ where: { email } });
    if (!user)
      return NextResponse.json({ error: "ไม่พบบัญชีลูกค้า" }, { status: 404 });

    // 🔐 ตรวจสอบรหัสผ่าน
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return NextResponse.json({ error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });

    // 🪪 สร้าง JWT (ใส่ role = "customer")
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: "customer" },
      SECRET,
      { expiresIn: "7d" }
    );

    // 🍪 ส่ง cookie กลับไป
    const res = NextResponse.json({
      message: "เข้าสู่ระบบสำเร็จ",
      role: "customer",
      redirect: "/shop",
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 วัน
    });

    return res;
  } catch (err) {
    console.error("Customer login error:", err);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในระบบ" },
      { status: 500 }
    );
  }
}
