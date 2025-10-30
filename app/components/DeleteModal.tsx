'use client';
import { motion, AnimatePresence } from "framer-motion";

export default function DeleteModal({
  show,
  onConfirm,
  onCancel,
}: {
  show: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white rounded-xl shadow-2xl w-[90%] max-w-md text-center p-6 relative"
          >
            {/* ปุ่มปิด */}
            <button
              onClick={onCancel}
              aria-label="Close"
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-800"
            >
              ✕
            </button>

            {/* ไอคอนแจ้งเตือน */}
            <svg
              className="mx-auto mb-4 text-red-500 w-12 h-12"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v3m0 4h.01M4.93 4.93l14.14 14.14M12 2a10 10 0 1 1-7.07 2.93"
              />
            </svg>

            {/* ข้อความ */}
            <h3 className="mb-5 text-lg font-semibold text-gray-800">
              Are you sure you want to delete this product?
            </h3>

            {/* ปุ่มยืนยัน/ยกเลิก */}
            <div className="flex justify-center gap-3">
              <button
                onClick={onConfirm}
                className="bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg text-sm px-5 py-2.5 shadow-sm"
              >
                Yes, delete it
              </button>
              <button
                onClick={onCancel}
                className="border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 rounded-lg text-sm px-5 py-2.5"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
