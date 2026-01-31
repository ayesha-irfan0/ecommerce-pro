"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
];

export default function HeroImageSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-105 rounded-3xl overflow-hidden shadow-2xl">
      <Image
        src={images[current]}
        alt="Luxury Shopping Experience"
        fill
        className="object-cover transition-all duration-700"
        priority
      />

      {/* Overlay label */}
      <div className="absolute bottom-5 left-5 bg-black/60 text-white px-4 py-2 rounded-lg text-sm">
        Luxury Shopping Experience
      </div>
    </div>
  );
}
