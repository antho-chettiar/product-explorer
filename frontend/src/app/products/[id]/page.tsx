"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import API_URL from "@/config/api";

export default function ProductsPage() {
  const { id } = useParams(); // categoryId
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Products in Category {id}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="border rounded-lg shadow p-4 hover:shadow-lg transition block"
          >
            <img
              src={product.image_url}
              alt={product.title}
              className="w-full h-60 object-cover rounded"
            />
            <h2 className="text-lg font-semibold mt-2">{product.title}</h2>
            <p className="text-gray-600">By {product.author}</p>
            <p className="text-green-600 font-bold">{product.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
