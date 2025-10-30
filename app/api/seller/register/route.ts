import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretkey";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    const existing = await prisma.seller.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ error: "อีเมลนี้ถูกใช้ไปแล้ว" }, { status: 400 });

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.seller.create({
      data: { name, email, password: hashed },
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: "seller" },
      SECRET,
      { expiresIn: "7d" }
    );

    const res = NextResponse.json({
      message: "สมัครสมาชิกสำเร็จ",
      role: "seller",
      redirect: "/pages",
    });

    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
