"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import API_URL from "@/config/api";

export default function CategoryPage() {
  const { id } = useParams();
  const [subcategories, setSubcategories] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/categories/${id}`)
      .then((res) => res.json())
      .then((data) => setSubcategories(data))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Category {id}</h1>
      <h2 className="mt-4 text-lg font-semibold">Subcategories:</h2>

      <ul className="list-disc pl-6 mt-2 space-y-2">
        {subcategories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/products/${cat.id}`}
              className="text-blue-600 underline hover:text-blue-800"
            >
              {cat.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
