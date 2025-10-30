"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Seller = {
  id: number;
  name: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  sellerId: number | null;
  seller?: Seller;
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [sellerId, setSellerId] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [user, setUser] = useState<{ email: string; name?: string } | null>(null);
  const router = useRouter();

  async function fetchProducts() {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      if (Array.isArray(data)) setProducts(data);
    } catch (err) {
      console.error("Fetch products error:", err);
    }
  }

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("/api/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/home");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("sellerId", sellerId);
    if (image) formData.append("image", image);

    if (editingId) {
      await fetch(`/api/products/${editingId}`, { method: "PUT", body: formData });
      setEditingId(null);
    } else {
      await fetch("/api/products", { method: "POST", body: formData });
    }

    setName("");
    setPrice("");
    setSellerId("");
    setImage(null);
    fetchProducts();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("ต้องการลบสินค้านี้หรือไม่?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  const handleEdit = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setPrice(p.price.toString());
    setSellerId(p.sellerId ? String(p.sellerId) : "");
    setImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] py-12 px-6 font-[Poppins]">

      {/* ✅ ส่วนทักทายผู้ใช้ */}
      <div className="flex justify-center items-center mb-10">
        {user ? (
          <div className="flex flex-col items-center bg-linear-to-r from-yellow-500/10 via-yellow-400/5 to-transparent 
                          border border-yellow-600/40 rounded-2xl p-6 shadow-[0_0_20px_rgba(255,215,0,0.15)] 
                          backdrop-blur-sm transition-all hover:shadow-[0_0_30px_rgba(255,215,0,0.3)]">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text 
                           bg-linear-to-r from-yellow-300 to-yellow-100 drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
              👋 สวัสดีคุณ {user.name || user.email}
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              ยินดีต้อนรับเข้าสู่ระบบจัดการสินค้า
            </p>
          </div>
        ) : (
          <p className="text-gray-400 animate-pulse">กำลังโหลดข้อมูลผู้ใช้...</p>
        )}
      </div>

      {/* 🔗 ปุ่มลิงก์ */}
      <div className="flex justify-center gap-4 mb-6 flex-wrap">
        <button
          onClick={handleLogout}
          className="text-yellow-400 hover:text-yellow-300 border border-yellow-600 px-6 py-2 rounded-full transition-all hover:shadow-[0_0_10px_rgba(255,215,0,0.5)]"
        >
          Logout
        </button>
        <Link
          href="/orders"
          className="text-yellow-400 hover:text-yellow-300 border border-yellow-600 px-6 py-2 rounded-full transition-all hover:shadow-[0_0_10px_rgba(255,215,0,0.5)]"
        >
          🛍️ ออเดอร์
        </Link>
      </div>

      <h1 className="text-5xl font-extrabold text-center mb-14 text-transparent bg-clip-text bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-200 drop-shadow-[0_0_20px_rgba(255,215,0,0.3)]">
        ✨ PRODUCT MANAGEMENT ✨
      </h1>

      {/* 🪄 ฟอร์มเพิ่ม / แก้ไขสินค้า */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#111] border border-[#2a2a2a] rounded-2xl shadow-[0_0_20px_rgba(255,215,0,0.1)] p-8 mb-20 max-w-4xl mx-auto"
      >
        <h2 className="text-2xl font-semibold mb-8 text-yellow-400">
          {editingId ? "✏️ แก้ไขสินค้า" : "➕ เพิ่มสินค้าใหม่"}
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <input
            type="text"
            placeholder="ชื่อสินค้า"
            className="bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg p-3 text-gray-100 focus:border-yellow-400 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="ราคา"
            className="bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg p-3 text-gray-100 focus:border-yellow-400 outline-none"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <input
            type="file"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="text-sm text-gray-400"
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className={`${
              editingId
                ? "bg-linear-to-r from-yellow-600 to-yellow-400"
                : "bg-linear-to-r from-yellow-500 to-yellow-300"
            } text-black font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-yellow-500/40 transition-all`}
          >
            {editingId ? "บันทึกการแก้ไข" : "เพิ่มสินค้า"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setName("");
                setPrice("");
                setSellerId("");
                setImage(null);
              }}
              className="bg-linear-to-r from-gray-700 to-gray-600 text-gray-200 font-semibold py-3 px-8 rounded-lg hover:opacity-80"
            >
              ยกเลิก
            </button>
          )}
        </div>
      </form>

      {/* 🛒 รายการสินค้า */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-4">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-[#181818] border border-[#2a2a2a] rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] transition-all overflow-hidden flex flex-col"
          >
            {p.imageUrl ? (
              <img src={p.imageUrl} alt={p.name} className="w-full h-52 object-cover" />
            ) : (
              <div className="w-full h-52 bg-[#222] flex items-center justify-center text-gray-500">
                ไม่มีรูปภาพ
              </div>
            )}

            <div className="p-5 flex flex-col flex-1">
              <h2 className="font-semibold text-xl mb-1 text-gray-100">{p.name}</h2>
              <p className="text-yellow-400 font-medium mb-1">
                ฿ {p.price.toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm mb-4">
                แม่ค้า: {p.seller?.name || (p.sellerId ? `#${p.sellerId}` : "ไม่ระบุ")}
              </p>

              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => handleEdit(p)}
                  className="flex-1 bg-linear-to-r from-yellow-500 to-yellow-400 text-black font-semibold py-2 rounded-lg hover:shadow-yellow-500/40"
                >
                  แก้ไข
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="flex-1 bg-linear-to-r from-red-600 to-red-500 text-white font-semibold py-2 rounded-lg hover:shadow-red-500/40"
                >
                  ลบ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
