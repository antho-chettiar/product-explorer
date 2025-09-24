"use client";

import { useState } from "react";
import API_URL from "@/config/api";
import Link from "next/link";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false); // NEW state

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true); // start loading
    try {
      const res = await fetch(`${API_URL}/products/search/${query}`);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className="p-4">
      <div className="flex space-x-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white p-2 rounded"
        >
          Search
        </button>
      </div>

      {/* 🔹 Loading skeletons */}
      {loading && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="border p-4 rounded shadow animate-pulse h-40"
            ></div>
          ))}
        </div>
      )}

      {/* 🔹 Search results */}
      {!loading && results.length > 0 && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {results.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded shadow hover:shadow-lg hover:scale-105 transition-transform duration-200"
            >
              <Link href={`/product/${product.id}`}>
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-40 object-cover rounded"
                />
                <h2 className="font-bold mt-2">{product.title}</h2>
              </Link>
              <p className="text-gray-600">{product.author}</p>
              <p className="text-green-600 font-bold">{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
