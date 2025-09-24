import "./globals.css";
import SearchBar from "./components/SearchBar";
import Header from "./components/Header";

export const metadata = {
  title: "Product Explorer",
  description: "Explore products with categories and search",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        {/* 🔹 Header */}
        <Header />

        {/* 🔹 Search bar */}
        <SearchBar />

        {/* 🔹 Page content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
