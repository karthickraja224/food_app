"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/food")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching foods:", err);
        setLoading(false);
      });
  }, []);

  // 🔄 Loading UI
  if (loading) {
    return (
      <p className="text-center mt-10 text-lg font-semibold">
        Loading food items...
      </p>
    );
  }

 const addToCart = (food) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const exist = cart.find((item) => item._id === food._id);

  if (exist) {
    cart = cart.map((item) =>
      item._id === food._id
        ? { ...item, qty: item.qty + 1 }
        : item
    );
  } else {
    cart.push({ ...food, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // 🔥 trigger update
  window.dispatchEvent(new Event("storage"));

  alert("Added to cart");
};

  return (
    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {foods.length === 0 ? (
        <p className="text-center col-span-3">No food items available</p>
      ) : (
        foods.map((food) => (
          <div
            key={food._id}
            className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition"
          >
            {/* 🍔 Image */}
           <img
  src={food.image}
  alt={food.name}
  className="w-full h-44 object-contain rounded-xl bg-white"
/>

            {/* 🍕 Name */}
            <h2 className="text-lg font-semibold mt-3">
              {food.name}
            </h2>

            {/* 💰 Price */}
            <p className="text-green-600 font-bold text-lg">
              ₹{food.price ? food.price : "Not Available"}
            </p>

            {/* 🛒 Button (next step use) */}
            <button className="mt-3 bg-black text-white px-4 py-2 rounded-lg w-full hover:bg-gray-800 transition" onClick={() => addToCart(food)}>
              Add to Cart
            </button>
          </div>
        ))
      )}
    </div>
  );
}