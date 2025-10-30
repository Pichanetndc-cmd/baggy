"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, ShoppingBag } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0f0f0f] text-[#f5f5f5] relative overflow-hidden font-[Poppins]">
      {/* แสงเบลอทองด้านหลัง */}
      <div className="absolute -top-40 -left-20 w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-3xl" />

      {/* เนื้อหาหลัก */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center"
      >
        <h1 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-linear-to-r from-yellow-500 via-yellow-300 to-yellow-200 drop-shadow-[0_0_25px_rgba(255,215,0,0.3)]">
          ✨ ยินดีต้อนรับสู่ Test Management System ✨
        </h1>
        <p className="text-gray-400 mb-12 text-sm">
          กรุณาเลือกประเภทผู้ใช้ของคุณเพื่อเข้าสู่ระบบ
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          {/* ปุ่มลูกค้า */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push("/customer/login")}
            className="group bg-[#111]/80 border border-yellow-500/30 rounded-2xl p-8 w-72 text-center hover:bg-[#1a1a1a]/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(255,215,0,0.1)] hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            <div className="flex justify-center mb-4">
              <User className="w-12 h-12 text-yellow-400 group-hover:text-yellow-300 transition" />
            </div>
            <h2 className="text-xl font-semibold text-yellow-400 mb-2">
              👛 เข้าสู่ระบบลูกค้า
            </h2>
            <p className="text-gray-400 text-sm">
              สำหรับลูกค้าที่ต้องการสั่งซื้อสินค้าและติดตามออเดอร์
            </p>
          </motion.button>

          {/* ปุ่มแม่ค้า */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => router.push("/login")}
            className="group bg-[#111]/80 border border-yellow-500/30 rounded-2xl p-8 w-72 text-center hover:bg-[#1a1a1a]/60 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(255,215,0,0.1)] hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            <div className="flex justify-center mb-4">
              <ShoppingBag className="w-12 h-12 text-yellow-400 group-hover:text-yellow-300 transition" />
            </div>
            <h2 className="text-xl font-semibold text-yellow-400 mb-2">
              👜 เข้าสู่ระบบแม่ค้า
            </h2>
            <p className="text-gray-400 text-sm">
              สำหรับแม่ค้าที่ต้องการจัดการสินค้าและออเดอร์
            </p>
          </motion.button>
        </div>
      </motion.div>

      {/* ลายน้ำ */}
      <p className="absolute bottom-6 text-gray-600 text-xs">
        © 2025 BAGGY Management — All rights reserved.
      </p>
    </div>
  );
}
