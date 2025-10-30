"use client";

import { useEffect, useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl?: string;
  seller: { name: string };
};

type Customer = {
  id: number;
  name: string;
};

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>("");
  const [newCustomer, setNewCustomer] = useState("");
  const [cart, setCart] = useState<{ productId: number; quantity: number }[]>(
    []
  );
  const [openCustomerList, setOpenCustomerList] = useState(false);

  // ✅ โหลดข้อมูล
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setProducts([]));

    fetch("/api/customers")
      .then((res) => res.json())
      .then(setCustomers)
      .catch(() => setCustomers([]));
  }, []);

  // ✅ เพิ่มลูกค้าใหม่
  async function handleAddCustomer() {
    if (!newCustomer.trim()) return alert("กรุณากรอกชื่อลูกค้า");
    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newCustomer.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add customer");
      setCustomers([...customers, data]);
      setSelectedCustomer(data.id.toString());
      setNewCustomer("");
      alert("✅ เพิ่มลูกค้าสำเร็จ");
    } catch {
      alert("❌ Failed to add customer");
    }
  }

  // ✅ เพิ่มสินค้าลงตะกร้า
  function addToCart(productId: number) {
    setCart((prev) => {
      const item = prev.find((i) => i.productId === productId);
      if (item) {
        return prev.map((i) =>
          i.productId === productId
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }

  // ✅ ไปหน้าตะกร้า
  function goToCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("customerId", selectedCustomer);
    window.location.href = "/cart";
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#f5f5f5] py-10 px-6 relative">
      {/* หัวข้อหลัก */}
      <h1 className="text-5xl font-bold text-center mb-6 text-yellow-400 drop-shadow">
        🛍️ ร้านค้าออนไลน์
      </h1>

      {/* แถบขั้นตอน */}
      <div className="flex justify-center items-center gap-3 text-sm text-gray-300 mb-10">
        <div
          className={`px-3 py-1 rounded-full ${
            selectedCustomer
              ? "bg-green-500 text-black"
              : "bg-yellow-500 text-black"
          }`}
        >
          ① เลือกลูกค้า
        </div>
        <span>➡️</span>
        <div className="px-3 py-1 rounded-full bg-yellow-500 text-black">
          ② เลือกสินค้า
        </div>
        <span>➡️</span>
        <div className="px-3 py-1 rounded-full bg-gray-600">
          ③ ไปหน้าตะกร้า
        </div>
        <span>➡️</span>
        <div className="px-3 py-1 rounded-full bg-gray-600">
          ④ ยืนยันสั่งซื้อ
        </div>
      </div>

      {/* ✅ เลือกลูกค้า */}
      <div className="max-w-md mx-auto mb-12 bg-[#141414] border border-[#2a2a2a] rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-yellow-400">
          👤 ขั้นตอนที่ 1: เลือกลูกค้าหรือเพิ่มใหม่
        </h2>
        <p className="text-gray-400 text-sm mb-3">
          ถ้าคุณยังไม่มีชื่อในระบบ ให้พิมพ์ชื่อแล้วกด “เพิ่ม”
        </p>

        <button
          onClick={() => setOpenCustomerList(!openCustomerList)}
          className="w-full bg-[#1f1f1f] border border-[#333] p-3 rounded-lg text-left flex justify-between items-center hover:bg-[#2a2a2a]"
        >
          {selectedCustomer
            ? customers.find((c) => c.id.toString() === selectedCustomer)?.name
            : "เลือกชื่อลูกค้า"}
          <span className="text-gray-400">{openCustomerList ? "▲" : "▼"}</span>
        </button>

        {openCustomerList && (
          <div className="mt-2 bg-[#1f1f1f] border border-[#333] rounded-lg max-h-48 overflow-y-auto">
            {customers.map((c) => (
              <div
                key={c.id}
                onClick={() => {
                  setSelectedCustomer(c.id.toString());
                  setOpenCustomerList(false);
                }}
                className={`px-4 py-2 cursor-pointer hover:bg-yellow-400/20 ${
                  selectedCustomer === c.id.toString()
                    ? "bg-yellow-400/20 text-yellow-300"
                    : ""
                }`}
              >
                {c.name}
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            placeholder="เพิ่มชื่อลูกค้าใหม่..."
            className="flex-1 bg-[#1f1f1f] border border-[#333] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={newCustomer}
            onChange={(e) => setNewCustomer(e.target.value)}
          />
          <button
            onClick={handleAddCustomer}
            className="bg-yellow-500 text-black px-5 rounded-lg font-semibold hover:bg-yellow-400"
          >
            เพิ่ม
          </button>
        </div>
      </div>

      {/* ✅ แสดงสินค้า */}
      <div className="text-center text-gray-400 mb-4">
        🛒 ขั้นตอนที่ 2: เลือกสินค้าที่ต้องการ แล้วกดปุ่ม “เพิ่มลงตะกร้า”
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-[#181818] border border-[#2a2a2a] rounded-2xl shadow-md hover:shadow-yellow-500/10 transition-all overflow-hidden flex flex-col"
          >
            <img
              src={p.imageUrl || "/no-image.png"}
              alt={p.name}
              className="w-full h-52 object-cover"
            />
            <div className="p-5 flex flex-col flex-1">
              <h2 className="text-lg font-semibold mb-1">{p.name}</h2>
              <p className="text-yellow-400 font-medium mb-2">
                ฿ {p.price.toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm mb-4">
                ขายโดย: {p.seller?.name}
              </p>
              <button
                onClick={() => addToCart(p.id)}
                className="mt-auto bg-yellow-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition"
              >
                เพิ่มลงตะกร้า 🛒
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ✅ ปุ่มไปหน้าตะกร้า + ดูออเดอร์ทั้งหมด */}
      <div className="text-center mt-14">
        <p className="text-gray-400 text-sm mb-4">
          เมื่อเลือกสินค้าเสร็จแล้ว กดปุ่ม “ไปหน้าตะกร้า” เพื่อดูรายละเอียดก่อนสั่งซื้อ
        </p>

        <div className="flex justify-center gap-4">
          <button
            disabled={!selectedCustomer || cart.length === 0}
            onClick={goToCart}
            className="bg-green-500 text-black font-semibold px-8 py-3 rounded-lg hover:bg-green-400 disabled:opacity-40 transition text-lg"
          >
            🛒 ไปหน้าตะกร้า ({cart.length})
          </button>

          <button
            onClick={() => (window.location.href = `/customer/${selectedCustomer}/orders/`)}
            className="bg-purple-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-purple-500 transition text-lg"
          >
            📦 ดูออเดอร์ทั้งหมด
          </button>
        </div>
      </div>
    </div>
  );
}
