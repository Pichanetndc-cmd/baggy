"use client";

import { use, useEffect, useState } from "react";


export default function CustomerOrdersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params); 
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await fetch(`/api/customers/${id}/orders`);
      const data = await res.json();
      setOrders(data);
      setLoading(false);
    };
    fetchOrders();
  }, [id]);

  if (loading) return <p className="text-center mt-10">กำลังโหลด...</p>;
  if (orders.length === 0)
    return <p className="text-center mt-10 text-gray-600">ยังไม่มีคำสั่งซื้อ</p>;

  // ✅ คำนวณยอดรวมทั้งหมดของลูกค้า
  const totalAllOrders = orders.reduce((sum, order) => {
    const orderTotal = order.orderItems.reduce(
      (sub: number, item: { price: number; quantity: number }) =>
        sub + item.price * item.quantity,
      0
    );
    return sum + orderTotal;
  }, 0);

  return (
    <div className="max-w-3xl mx-auto mt-10 space-y-6">
      <h1 className="text-2xl font-bold mb-4">
        🛍 รายการสั่งซื้อของลูกค้า #{id}
      </h1>

      {orders.map((order) => {
        const orderTotal = order.orderItems.reduce(
          (sum: number, item: any) => sum + item.price * item.quantity,
          0
        );

        return (
          <div key={order.id} className="border rounded-xl p-4 shadow">
            <h2 className="font-semibold">
              คำสั่งซื้อ #{order.id} —{" "}
              {new Date(order.createdAt).toLocaleString("th-TH")}
            </h2>

            <table className="w-full mt-3 border-t">
              <thead>
                <tr className="text-left bg-gray-100">
                  <th className="py-2 px-3">สินค้า</th>
                  <th className="py-2 px-3">จำนวน</th>
                  <th className="py-2 px-3">ราคา</th>
                  <th className="py-2 px-3">แม่ค้า</th>
                </tr>
              </thead>
              <tbody>
                {order.orderItems.map((item: any) => (
                  <tr key={item.id} className="border-b">
                    <td className="py-2 px-3">{item.product?.name}</td>
                    <td className="py-2 px-3">{item.quantity}</td>
                    <td className="py-2 px-3">
                      {(item.price * item.quantity).toLocaleString()} บาท
                    </td>
                    <td className="py-2 px-3">
                      {item.product?.seller?.name ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-right mt-2 font-semibold text-lg">
              รวมคำสั่งซื้อ: {orderTotal.toLocaleString()} บาท
            </div>
          </div>
        );
      })}

      <div className="text-right mt-6 font-bold text-2xl text-green-700 border-t pt-4">
        💰 ยอดรวมทั้งหมด: {totalAllOrders.toLocaleString()} บาท
      </div>
    </div>
  );
}
