"use client";
import { useEffect, useState } from "react";
import API_URL from "@/config/api";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API_URL}/cart/1`);
      const data = await res.json();
      setCartItems(data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (productId: number) => {
    try {
      await fetch(`${API_URL}/cart/1/${productId}`, { method: "DELETE" });
      fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckout = async () => {
    try {
      // Clear cart
      for (const product of cartItems) {
        await fetch(`${API_URL}/cart/1/${product.id}`, { method: "DELETE" });
      }
      setCartItems([]);
      alert("Checkout successful! 🎉");
    } catch (err) {
      console.error(err);
    }
  };

  const total = cartItems.reduce((sum, item) => sum + parseFloat(item.price.slice(1)), 0);

  if (loading) return <p className="p-6">Loading cart...</p>;
  if (cartItems.length === 0)
    return <p className="p-6">🛒 Your cart is empty</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cartItems.map((product) => (
          <div key={product.id} className="border rounded p-4 shadow bg-white">
            <img src={product.image_url} alt={product.title} className="w-full h-40 object-cover rounded" />
            <h2 className="font-bold mt-2">{product.title}</h2>
            <p className="text-gray-600">{product.author}</p>
            <p className="text-green-600 font-bold">{product.price}</p>
            <button
              onClick={() => handleRemove(product.id)}
              className="mt-3 bg-red-500 text-white px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <p className="text-xl font-bold">Total: ${total.toFixed(2)}</p>
        <button
          onClick={handleCheckout}
          className="mt-3 bg-green-600 text-white px-4 py-2 rounded"
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
