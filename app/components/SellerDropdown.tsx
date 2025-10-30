"use client";

import { useEffect, useState } from "react";

type Seller = {
  id: number;
  name: string;
};

export default function SellerDropdown() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [selectedSeller, setSelectedSeller] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const res = await fetch("/api/seller");
        if (!res.ok) throw new Error("Failed to fetch sellers");
        const data = await res.json();
        setSellers(data);
      } catch (error) {
        console.error("Error loading sellers:", error);
      }
    };
    fetchSellers();
  }, []);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="text-white bg-linear-to-r from-yellow-500 to-yellow-300 hover:from-yellow-400 hover:to-yellow-200
                   font-semibold rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center transition"
      >
        {selectedSeller || "เลือกผู้ขาย"}
        <svg
          className="w-3 h-3 ml-2 text-black"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute mt-2 w-44 bg-white divide-y divide-gray-100 rounded-lg shadow-lg dark:bg-gray-800">
          <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
            {sellers.map((seller) => (
              <li key={seller.id}>
                <button
                  onClick={() => {
                    setSelectedSeller(seller.name);
                    setOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  {seller.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
