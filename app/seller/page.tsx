"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  sellerId: number;
};

type Seller = {
  id: number;
  name: string;
  createdAt: string;
  products?: Product[];
};

export default function SellerPage() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ ดึงข้อมูลแม่ค้าพร้อมสินค้า
  useEffect(() => {
    fetch("/api/sellers?include=products")
      .then((res) => res.json())
      .then((data) => setSellers(data))
      .catch((err) => console.error("❌ Fetch sellers error:", err));
  }, []);

  // ✅ เพิ่มแม่ค้าใหม่
  const addSeller = async () => {
    if (!name.trim()) return alert("กรุณากรอกชื่อแม่ค้า");
    setLoading(true);
    try {
      const res = await fetch("/api/sellers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "เพิ่มแม่ค้าไม่สำเร็จ");
      setSellers((prev) => [...prev, data]);
      setName("");
      alert("✅ เพิ่มแม่ค้าสำเร็จ");
    } catch (error: any) {
      alert(`❌ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#111] text-white p-6">
      <h1 className="text-3xl font-bold mb-6">🧺 จัดการแม่ค้า</h1>

      {/* ✅ ฟอร์มเพิ่มแม่ค้า */}
      <div className="mb-8 flex gap-2">
        <input
          type="text"
          placeholder="ชื่อแม่ค้า..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 p-2 bg-[#222] border border-[#333] rounded-lg"
        />
        <button
          onClick={addSeller}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
        >
          {loading ? "กำลังเพิ่ม..." : "เพิ่มแม่ค้า"}
        </button>
      </div>

      {/* ✅ รายชื่อแม่ค้า + รายการสินค้า */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sellers.map((seller) => (
          <div
            key={seller.id}
            className="bg-[#1a1a1a] p-4 rounded-lg border border-[#333]"
          >
            <h2 className="text-xl font-semibold">{seller.name}</h2>
            <p className="text-sm text-gray-400 mb-3">
              สร้างเมื่อ: {new Date(seller.createdAt).toLocaleString()}
            </p>

            {/* ✅ รายการสินค้าในแม่ค้า */}
            {seller.products && seller.products.length > 0 ? (
              <div className="mb-3">
                <h3 className="font-semibold mb-1 text-green-400">🛍️ รายการสินค้า:</h3>
                <ul className="list-disc ml-5 text-sm text-gray-300">
                  {seller.products.map((p) => (
                    <li key={p.id}>
                      {p.name} — {p.price.toLocaleString()}฿
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-gray-500 italic mb-3">ไม่มีสินค้า</p>
            )}

            {/* ✅ ปุ่มไปหน้ารายละเอียดแม่ค้า */}
            <Link
              href={`/sellers/${seller.id}`}
              className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md inline-block text-white"
            >
              🔍 ดูรายละเอียด
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
