"use client";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }: any) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow hover:scale-105 transition p-4">
      <img
        src={product.image}
        className="h-48 w-full object-cover rounded"
      />
      <h3 className="mt-3 font-semibold">{product.title}</h3>
      <p className="text-indigo-600 font-bold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-indigo-600 text-white py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
