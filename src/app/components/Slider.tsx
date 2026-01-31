"use client";
import { useEffect, useState } from "react";

// ✅ Local images from public/imgs folder
const slides = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      3000 // change image every 3 seconds
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-[70vh] relative overflow-hidden rounded-xl">
      <img
        src={slides[index]}
        className="w-full h-full object-cover"
        alt={`Hero Banner ${index + 1}`}
      />

      {/* Overlay text */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="hero-title text-5xl md:text-6xl font-bold">
            Luxury Shopping Experience
          </h1>
          <p className="mt-4 text-lg">Premium Products • Modern Design</p>
        </div>
      </div>
    </div>
  );
}
