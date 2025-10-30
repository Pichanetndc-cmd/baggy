"use client";

import { useEffect, useState } from "react";

type Customer = {
  id: number;
  name: string;
};

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  async function fetchCustomers() {
    const res = await fetch("/api/customers");
    const data = await res.json();
    setCustomers(data);
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      await fetch(`/api/customers/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      setEditingId(null);
    } else {
      await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    }

    setName("");
    fetchCustomers();
  };

  const handleEdit = (customer: Customer) => {
    setName(customer.name);
    setEditingId(customer.id);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this customer?")) return;
    await fetch(`/api/customers/${id}`, { method: "DELETE" });
    fetchCustomers();
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0b0b] to-[#1a1a1a] text-[#f5f5f5] py-12 px-6 font-[Poppins]">
      <h1 className="text-5xl font-extrabold text-center mb-14 text-transparent bg-clip-text bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-200 drop-shadow-[0_0_12px_rgba(250,204,21,0.4)]">
        👤 CUSTOMER MANAGER
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-[#141414]/90 border border-[#2a2a2a] rounded-2xl shadow-[0_0_25px_rgba(250,204,21,0.15)] p-8 mb-16 max-w-3xl mx-auto backdrop-blur-md"
      >
        <h2 className="text-2xl font-semibold mb-8 text-yellow-400">
          {editingId ? "✏️ Edit Customer" : "➕ Add New Customer"}
        </h2>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Customer Name"
            className="flex-1 bg-[#1f1f1f] border border-[#3a3a3a] rounded-lg p-3 text-gray-100 focus:ring-2 focus:ring-yellow-400 outline-none"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <button
            type="submit"
            className={`${
              editingId
                ? "bg-linear-to-r from-yellow-600 to-yellow-400"
                : "bg-linear-to-r from-yellow-500 to-yellow-300"
            } text-black font-semibold py-2 px-6 rounded-lg shadow-md shadow-yellow-500/30 hover:shadow-yellow-400/50 transition-all duration-300`}
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
            }}
            className="bg-linear-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-gray-200 font-semibold py-2 px-6 rounded-lg shadow-md transition-all duration-300"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {customers.map((c) => (
          <div
            key={c.id}
            className="bg-[#181818] border border-[#2a2a2a] rounded-2xl shadow-lg shadow-black/30 hover:shadow-yellow-600/30 transition-all duration-300 p-6 flex flex-col"
          >
            <h2 className="text-2xl font-bold mb-4 text-yellow-300">{c.name}</h2>
            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => handleEdit(c)}
                className="flex-1 bg-linear-to-r from-yellow-500 to-yellow-400 text-black font-semibold py-2 rounded-lg hover:from-yellow-400 hover:to-yellow-300 transition-all duration-300"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(c.id)}
                className="flex-1 bg-linear-to-r from-red-600 to-red-500 text-white font-semibold py-2 rounded-lg hover:shadow-red-500/50 transition-all duration-300"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
