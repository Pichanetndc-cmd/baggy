// app/api/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  // สร้าง response เพื่อล้าง cookie token
  const res = NextResponse.json({ success: true });

  // ลบ cookie ชื่อ "token"
  res.cookies.set("token", "", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    expires: new Date(0), // หมดอายุทันที
    path: "/",
  });

  return res;
}
