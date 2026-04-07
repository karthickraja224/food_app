"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/order")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  // 📊 Stats
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🛠️ Admin Dashboard</h1>

      {/* 🔥 Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Total Orders</h2>
          <p className="text-2xl font-bold">{totalOrders}</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Revenue</h2>
          <p className="text-2xl font-bold text-green-600">
            ₹{totalRevenue}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Status</h2>
          <p className="text-2xl font-bold text-blue-600">
            Active
          </p>
        </div>
      </div>

      {/* 📦 Orders List */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="font-semibold mb-3">Recent Orders</h2>

        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="border-b py-3 flex justify-between"
            >
              <div>
                <p className="font-semibold">
                  #{order._id.slice(-5)}
                </p>
                <p>₹{order.total}</p>
              </div>
              <span className="text-green-600 font-bold">
                Paid
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}