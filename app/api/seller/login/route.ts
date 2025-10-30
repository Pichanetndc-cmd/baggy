import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretkey";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // 1️⃣ ตรวจสอบว่าอีเมลมีอยู่หรือไม่
    const user = await prisma.seller.findUnique({ where: { email } });
    if (!user)
      return NextResponse.json({ error: "ไม่พบบัญชีผู้ใช้" }, { status: 404 });

    // 2️⃣ ตรวจสอบรหัสผ่าน
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return NextResponse.json({ error: "รหัสผ่านไม่ถูกต้อง" }, { status: 401 });

    // 3️⃣ สร้าง JWT (ใส่ role = "seller")
    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: "seller" },
      SECRET,
      { expiresIn: "7d" }
    );

    // 4️⃣ ส่ง token กลับพร้อม cookie
    const res = NextResponse.json({
      message: "เข้าสู่ระบบสำเร็จ",
      role: "seller",
      redirect: "/page",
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
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" },
      { status: 500 }
    );
  }
}
