"use client";

import { useState } from "react";

export default function AddFood() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);

  const handleAdd = async () => {
    if (!file) {
      alert("Select image");
      return;
    }

    // 📸 upload file
    const formData = new FormData();
    formData.append("file", file);

    const uploadRes = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const imgData = await uploadRes.json();

    // 💾 save food
    await fetch("/api/food", {
      method: "POST",
      body: JSON.stringify({
        name,
        price,
        image: imgData.url,
      }),
    });

    alert("Food Added ✅");

    setName("");
    setPrice("");
    setFile(null);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Add Food 🍔</h2>

        <input
          placeholder="Food Name"
          className="border p-2 w-full mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Price"
          className="border p-2 w-full mb-3"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* 📸 FILE INPUT */}
        <input
          type="file"
          className="mb-3"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleAdd}
          className="bg-black text-white w-full py-2 rounded"
        >
          Upload Food
        </button>
      </div>
    </div>
  );
}