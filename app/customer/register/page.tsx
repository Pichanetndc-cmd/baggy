"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function CustomerRegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/customers/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("✅ สมัครสมาชิกสำเร็จ! กำลังพาไปหน้าช้อป...");
      setTimeout(() => (window.location.href = "/shop"), 1500);
    } else {
      setMessage(data.error || "เกิดข้อผิดพลาด");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#1a1a1a] via-[#0f0f0f] to-[#2d2d2d] text-white relative overflow-hidden">
      <div className="absolute -top-32 -left-24 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-pink-500/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md bg-[#141414]/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-[#2a2a2a]"
      >
        <h1 className="text-3xl font-bold text-center mb-2 text-yellow-400 drop-shadow">
          👛 สมัครสมาชิกลูกค้า
        </h1>
        <p className="text-center text-gray-400 mb-6 text-sm">
          ลงทะเบียนเพื่อเริ่มต้นการช้อปปิ้งของคุณ
        </p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="text-sm text-gray-300">ชื่อ-นามสกุล</label>
            <input
              type="text"
              className="w-full mt-1 bg-[#1f1f1f] border border-[#333] rounded-lg p-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none"
              placeholder="เช่น สมชาย ใจดี"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">อีเมล</label>
            <input
              type="email"
              className="w-full mt-1 bg-[#1f1f1f] border border-[#333] rounded-lg p-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">รหัสผ่าน</label>
            <input
              type="password"
              className="w-full mt-1 bg-[#1f1f1f] border border-[#333] rounded-lg p-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none"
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
            className="w-full bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-200 text-black font-semibold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] transition text-lg shadow-md"
          >
            สมัครสมาชิก
          </motion.button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-400">
          มีบัญชีอยู่แล้ว?{" "}
          <a href="/customer/login" className="text-yellow-400 hover:underline hover:text-yellow-300">
            เข้าสู่ระบบ
          </a>
        </div>
      </motion.div>
    </div>
  );
}
