"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SellerRegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/seller/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("✨ สมัครสมาชิกแม่ค้าสำเร็จ! กำลังเข้าสู่ระบบ...");
      setTimeout(() => (window.location.href = "/"), 1500);
    } else {
      setMessage(data.error || "เกิดข้อผิดพลาด");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-brrom-[#0a0a0a] via-[#141414] to-[#1f1f1f] text-[#f5f5f5] relative overflow-hidden font-[Poppins]">
      <div className="absolute -top-32 -left-20 w-[400px] h-[400px] bg-yellow-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-[#111]/90 backdrop-blur-md rounded-2xl p-10 shadow-[0_0_25px_rgba(255,215,0,0.1)] border border-yellow-500/20"
      >
        <h1 className="text-3xl font-extrabold text-center mb-3 text-transparent bg-clip-text bg-linear-to-r from-yellow-400 to-yellow-200 drop-shadow-[0_0_10px_rgba(255,215,0,0.4)]">
          👜 สมัครสมาชิกแม่ค้า
        </h1>
        <p className="text-center text-gray-400 mb-8 text-sm">
          ลงทะเบียนเพื่อเริ่มขายสินค้าแบรนด์เนมของคุณ
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="text-sm text-yellow-300">ชื่อร้าน / ชื่อแม่ค้า</label>
            <input
              type="text"
              className="w-full mt-1 bg-[#1a1a1a] border border-yellow-500/20 rounded-lg p-3 text-sm text-gray-100 focus:ring-2 focus:ring-yellow-400 outline-none shadow-inner shadow-black/40"
              placeholder="ชื่อแม่ค้าหรือชื่อร้าน"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              className="text-yellow-400 text-sm text-center"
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
            สมัครสมาชิก
          </motion.button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-400">
          มีบัญชีอยู่แล้ว?{" "}
          <a href="/login" className="text-yellow-400 hover:underline hover:text-yellow-300">
            เข้าสู่ระบบ
          </a>
        </div>
      </motion.div>
    </div>
  );
}
