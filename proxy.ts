// ✅ /src/proxy.ts หรือ /proxy.ts (ขึ้นอยู่กับโครงสร้างโปรเจกต์)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  // ถ้าไม่มี token → redirect ไปหน้า /home
  if (!token) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  // ผ่านได้ → ไปต่อ
  return NextResponse.next();
}

// ✅ ใช้แทน config.matcher เดิม
export const config = {
  matcher: ["/shop/:path*", "/page/:path*", "/orders/:path*", "/"],
};
