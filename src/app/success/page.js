"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/order")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">🛠️ Admin Dashboard</h1>

      <div className="bg-white rounded-xl shadow p-4">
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
                  Order ID: {order._id}
                </p>
                <p>Total: ₹{order.total}</p>
              </div>

              <div className="text-green-600 font-bold">
                Paid ✅
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}