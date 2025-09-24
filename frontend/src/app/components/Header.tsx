"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">
        <Link href="/">Product Explorer</Link>
      </h1>
      <nav className="space-x-4">
        <Link href="/">Home</Link>
        <Link href="/categories/1">Category 1</Link>
        <Link href="/categories/2">Category 2</Link>
        <Link href="/categories/3">Category 3</Link>
      </nav>
    </header>
  );
}
