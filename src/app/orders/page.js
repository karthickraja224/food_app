"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/order")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">📦 My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white p-4 rounded-xl shadow mb-3"
          >
            <p className="font-semibold">
              Order ID: {order._id}
            </p>

            <p>Total: ₹{order.total}</p>

            <p className="text-green-600">Paid ✅</p>
          </div>
        ))
      )}
    </div>
  );
}