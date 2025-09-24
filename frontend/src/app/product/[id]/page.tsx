"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import API_URL from "@/config/api";

export default function ProductDetailPage() {
  const { id } = useParams(); // productId
  const [product, setProduct] = useState<any>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/product/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  const addToCart = async () => {
    try {
      const res = await fetch(`${API_URL}/cart/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "1", // for now static user
          product: {
            id: product.id,
            title: product.title,
            price: product.price,
            image_url: product.image_url,
          },
        }),
      });

      if (!res.ok) throw new Error("Failed to add");

      setMessage("✅ Added to cart!");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add to cart");
    }
  };

  if (!product) return <p className="p-6">Loading product...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
      <img
        src={product.image_url}
        alt={product.title}
        className="w-full max-w-md h-80 object-cover rounded mb-4"
      />
      <p className="text-lg">By {product.author}</p>
      <p className="text-green-600 font-bold text-xl mt-2">{product.price}</p>
      <p className="mt-4 text-gray-700">{product.description}</p>

      {/* Add to Cart Button */}
      <button
        onClick={addToCart}
        className="bg-green-600 text-white px-4 py-2 rounded mt-6"
      >
        Add to Cart
      </button>

      {/* Status Message */}
      {message && <p className="mt-3">{message}</p>}
    </div>
  );
}
