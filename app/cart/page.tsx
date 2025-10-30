"use client";

import { useEffect, useState } from "react";

type Product = { id: number; name: string; price: number };

export default function CartPage() {
  const [cart, setCart] = useState<{ productId: number; quantity: number }[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customerId, setCustomerId] = useState<string>("");

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const savedCustomer = localStorage.getItem("customerId") || "";
    setCart(savedCart);
    setCustomerId(savedCustomer);

    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => console.error("❌ Failed to load products:", err));
  }, []);

  const total = cart.reduce((sum, c) => {
    const product = products.find((p) => p.id === c.productId);
    return sum + (product ? product.price * c.quantity : 0);
  }, 0);

  async function handleCheckout() {
    try {
      console.log("🧾 Checkout payload:", { customerId, cart });

      // ตรวจสอบข้อมูลก่อนส่ง
      if (!customerId) {
        alert("⚠️ กรุณาเข้าสู่ระบบลูกค้าก่อนสั่งซื้อ");
        return;
      }

      if (cart.length === 0) {
        alert("⚠️ ไม่มีสินค้าในตะกร้า");
        return;
      }

      // เตรียมข้อมูลส่งให้ API
      const items = cart.map((c) => {
        const product = products.find((p) => p.id === c.productId);
        return {
          productId: c.productId,
          quantity: c.quantity,
          price: product?.price ?? 0,
        };
      });

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId: Number(customerId), items }),
      });

      const data = await res.json().catch(() => ({}));
      console.log("📦 API Response:", res.status, data);

      if (!res.ok) throw new Error(data.error || "Failed to checkout");

      alert("✅ สั่งซื้อเรียบร้อยแล้ว!");
      localStorage.removeItem("cart");
      window.location.href = "/shop";
    } catch (err) {
      console.error("❌ Checkout Error:", err);
      alert("❌ ไม่สามารถสั่งซื้อได้");
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-[#f5f5f5] py-12 px-6">
      <h1 className="text-5xl font-bold text-center mb-12 text-yellow-400">
        🛒 CART
      </h1>

      <div className="max-w-3xl mx-auto bg-[#181818] border border-[#2a2a2a] rounded-2xl p-8">
        {cart.length === 0 ? (
          <p className="text-center text-gray-400">ยังไม่มีสินค้าในตะกร้า</p>
        ) : (
          <>
            {cart.map((c) => {
              const product = products.find((p) => p.id === c.productId);
              if (!product) return null;
              return (
                <div
                  key={product.id}
                  className="flex justify-between items-center py-3 border-b border-[#333]"
                >
                  <span>{product.name}</span>
                  <span>
                    {c.quantity} x ฿{product.price.toLocaleString()}
                  </span>
                </div>
              );
            })}
            <div className="text-right text-xl font-bold text-yellow-400 mt-4">
              รวมทั้งหมด: ฿ {total.toLocaleString()}
            </div>

            {/* ✅ ปุ่ม checkout */}
            <div className="flex justify-end mt-6">
              <button
                onClick={handleCheckout}
                className="bg-green-500 text-black font-semibold py-2 px-6 rounded-lg hover:bg-green-400"
              >
                ยืนยันคำสั่งซื้อ ✅
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
