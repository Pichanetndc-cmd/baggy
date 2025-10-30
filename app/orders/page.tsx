"use client";

import { useEffect, useState } from "react";

type Order = {
  id: number;
  createdAt: string;
  customer: { name: string };
  orderItems: {
    id: number;
    quantity: number;
    price: number;
    product: { name: string; seller: { name: string } };
  }[];
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [sellerName, setSellerName] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchOrders = async (name?: string) => {
    setLoading(true);
    try {
      const query = name ? `?sellerName=${encodeURIComponent(name)}` : "";
      const res = await fetch(`/api/orders${query}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(); // โหลดออเดอร์ทั้งหมดตอนเริ่ม
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white p-6">
      <h1 className="text-4xl font-bold text-yellow-400 mb-8 text-center">
        🧾 รายการออเดอร์แม่ค้า
      </h1>

      {/* ช่องค้นหาชื่อแม่ค้า */}
      <div className="flex justify-center mb-8 gap-2">
        <input
          type="text"
          placeholder="🔍 พิมพ์ชื่อแม่ค้า เช่น แม่ปลา..."
          value={sellerName}
          onChange={(e) => setSellerName(e.target.value)}
          className="px-4 py-2 rounded-lg bg-[#1a1a1a] border border-[#333] text-white w-64 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <button
          onClick={() => fetchOrders(sellerName)}
          className="px-4 py-2 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
        >
          ค้นหา
        </button>
        <button
          onClick={() => {
            setSellerName("");
            fetchOrders();
          }}
          className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition"
        >
          รีเซ็ต
        </button>
      </div>

      {/* โหลด */}
      {loading && <p className="text-center text-gray-400">⏳ กำลังโหลด...</p>}

      {/* ไม่มีข้อมูล */}
      {!loading && orders.length === 0 && (
        <p className="text-center text-gray-400">ไม่พบออเดอร์</p>
      )}

      {/* แสดงออเดอร์ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map((order) => {
          const total = order.orderItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
          );
          return (
            <div
              key={order.id}
              className="bg-[#1a1a1a] p-5 rounded-xl border border-[#333] shadow-lg hover:shadow-yellow-400/10 transition"
            >
              <h2 className="text-lg font-semibold mb-2">
                📦 ออเดอร์ #{order.id}
              </h2>
              <p className="text-gray-400 text-sm">
                ลูกค้า: {order.customer?.name || "-"}
              </p>
              <p className="text-gray-400 text-sm mb-3">
                วันที่: {new Date(order.createdAt).toLocaleString()}
              </p>

              <ul className="text-sm mb-3 space-y-1">
                {order.orderItems.map((item) => (
                  <li key={item.id}>
                    • {item.product.name} ({item.product.seller.name}) ×{" "}
                    {item.quantity} ={" "}
                    <span className="text-yellow-400">
                      ฿{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="font-bold text-yellow-400">
                รวมทั้งหมด: ฿{total.toLocaleString()}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
