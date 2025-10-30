import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretkey";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // ตรวจสอบว่ามีอีเมลนี้ในระบบแล้วหรือยัง
    const existing = await prisma.customer.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ error: "อีเมลนี้ถูกใช้ไปแล้ว" }, { status: 400 });

    // เข้ารหัสรหัสผ่าน
    const hashed = await bcrypt.hash(password, 10);

    // สร้างบัญชีลูกค้าใหม่
    const user = await prisma.customer.create({
      data: { name, email, password: hashed },
    });

    // สร้าง token JWT พร้อมระบุ role
    const token = jwt.sign(
      { id: user.id, email: user.email, role: "customer" },
      SECRET,
      { expiresIn: "7d" }
    );

    // สร้าง response และแนบ cookie
    const res = NextResponse.json({
      message: "สมัครสมาชิกสำเร็จ",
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
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
