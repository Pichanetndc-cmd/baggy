'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Carousel({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return; // ไม่ต้องวนถ้ามีรูปเดียว
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0)
    return (
      <div className="w-full h-64 flex items-center justify-center bg-gray-200 rounded-lg">
        <span className="text-gray-500">No images</span>
      </div>
    );

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-2xl shadow-lg">
      {/* ภาพ */}
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`Slide ${i + 1}`}
          className={`absolute w-full h-full object-cover transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* ปุ่มก่อนหน้า / ถัดไป */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => setIndex((index - 1 + images.length) % images.length)}
            className="absolute top-1/2 left-3 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setIndex((index + 1) % images.length)}
            className="absolute top-1/2 right-3 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}

      {/* จุดแสดงสถานะ */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? 'bg-white' : 'bg-white/50 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
