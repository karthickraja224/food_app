"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex justify-between p-4 bg-black text-white">
      <Link href="/">
        <h1 className="font-bold cursor-pointer">🍔 FoodApp</h1>
      </Link>

      <div className="flex gap-4">
        {/* ✅ FIX: use Link */}
        <Link href="/cart">
          <button className="bg-white text-black px-3 py-1 rounded">
            Cart
          </button>
        </Link>

        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>
    </div>
  );
}