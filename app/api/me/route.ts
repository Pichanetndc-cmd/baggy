import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretkey";

export async function GET(req: Request) {
  try {
    const cookie = req.headers.get("cookie") || "";
    const token = cookie
      .split("; ")
      .find((c) => c.startsWith("token="))
      ?.split("=")[1];

    if (!token) {
      return NextResponse.json({ error: "ไม่มี token" }, { status: 401 });
    }

    const decoded = jwt.verify(token, SECRET) as {
      id: number;
      email: string;
      name: string;
    };

    // ✅ ส่งข้อมูลผู้ใช้กลับไป (จะได้เอาไปโชว์ชื่อ)
    return NextResponse.json({
      user: decoded,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "token ไม่ถูกต้อง หรือหมดอายุ" },
      { status: 401 }
    );
  }
}
