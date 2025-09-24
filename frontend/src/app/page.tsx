"use client";
import Link from "next/link";
import SearchBar from "./components/SearchBar";

export default function Home() {
  const categories = [
    { id: 1, title: "Fiction & Non-Fiction" },
    { id: 2, title: "Science & History" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome to Product Explorer 📚</h1>
      <p className="mt-2 text-gray-600">Choose a category to start exploring.</p>
      <h1 className="text-2xl font-bold mb-4">Explore Products</h1>
      {/* <SearchBar /> */}

      <ul className="mt-6 space-y-3">
        {categories.map((cat) => (
          <li key={cat.id}>
            <Link
              href={`/categories/${cat.id}`}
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
