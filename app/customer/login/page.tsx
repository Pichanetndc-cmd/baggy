"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/customers/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      window.location.href = "/shop"; // หน้าหลักของลูกค้า
    } else {
      setMessage(data.error || "เข้าสู่ระบบไม่สำเร็จ");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#0a0a0a] via-[#141414] to-[#1f1f1f] text-[#f5f5f5] relative overflow-hidden font-[Poppins]">
      {/* แสงทองเบลอพื้นหลัง */}
      <div className="absolute -top-32 -left-20 w-[400px] h-[400px] bg-yellow-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-[#111]/90 backdrop-blur-md rounded-2xl p-10 shadow-[0_0_25px_rgba(255,215,0,0.1)] border border-yellow-500/20"
      >
        <h1 className="text-3xl font-extrabold text-center mb-3 text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-yellow-200 drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]">
          🛍️ ลูกค้าเข้าสู่ระบบ
        </h1>
        <p className="text-center text-gray-400 mb-8 text-sm">
          เข้าสู่ระบบเพื่อเริ่มช้อปปิ้งสินค้าแบรนด์เนมของคุณ
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm text-yellow-300">อีเมล</label>
            <input
              type="email"
              className="w-full mt-1 bg-[#1a1a1a] border border-yellow-500/20 rounded-lg p-3 text-sm text-gray-100 focus:ring-2 focus:ring-yellow-400 outline-none shadow-inner shadow-black/40"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm text-yellow-300">รหัสผ่าน</label>
            <input
              type="password"
              className="w-full mt-1 bg-[#1a1a1a] border border-yellow-500/20 rounded-lg p-3 text-sm text-gray-100 focus:ring-2 focus:ring-yellow-400 outline-none shadow-inner shadow-black/40"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {message && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-sm text-center"
            >
              {message}
            </motion.p>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-linear-to-r from-yellow-500 via-yellow-400 to-yellow-300 text-black font-semibold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition text-lg shadow-md"
          >
            เข้าสู่ระบบ
          </motion.button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-400">
          ยังไม่มีบัญชี?{" "}
          <a
            href="/customer/register"
            className="text-yellow-400 hover:underline hover:text-yellow-300"
          >
            สมัครสมาชิก
          </a>
        </div>
      </motion.div>
    </div>
  );
}
