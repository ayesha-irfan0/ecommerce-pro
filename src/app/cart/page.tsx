"use client";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.map((item: any) => (
        <div
          key={item.id}
          className="flex justify-between bg-white p-4 rounded mb-4"
        >
          <div className="flex gap-4">
            <img src={item.image} className="w-16 h-16 rounded object-cover" />
            <div>
              <h3>{item.title}</h3>
              <p>${item.price}</p>
            </div>
          </div>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">Total: ${total}</h2>
      <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded">
        Checkout (Demo)
      </button>
    </div>
  );
}
