"use client";
import { useEffect, useState } from "react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  // 🔄 Load + listen cart
  useEffect(() => {
    const loadCart = () => {
      const saved = localStorage.getItem("cart");
      setCart(saved ? JSON.parse(saved) : []);
    };

    loadCart();

    window.addEventListener("storage", loadCart);
    return () => window.removeEventListener("storage", loadCart);
  }, []);

  // ➕ Increase qty
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item._id === id ? { ...item, qty: item.qty + 1 } : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ➖ Decrease qty
  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item._id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter((item) => item.qty > 0);

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ❌ Remove item
  const removeItem = (id) => {
    const updated = cart.filter((item) => item._id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // 💰 Total
  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // 📦 Load Razorpay
  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // 💳 PAYMENT
  const handlePayment = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const ok = await loadRazorpay();

    if (!ok) {
      alert("Razorpay failed to load");
      return;
    }

    try {
      // 🔥 Create order
      const res = await fetch("/api/payment", {
        method: "POST",
        body: JSON.stringify({ amount: total }),
      });

      const order = await res.json();

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        name: "Food App",
        description: "Food Order Payment",
        order_id: order.id,

      handler: async function (response) {
  // 🔐 verify payment
  const verify = await fetch("/api/verify", {
    method: "POST",
    body: JSON.stringify(response),
  });

  const result = await verify.json();

  if (!result.success) {
    alert("Payment verification failed ❌");
    return;
  }

  // ✅ save order
  await fetch("/api/order", {
    method: "POST",
    body: JSON.stringify({
      userId: "demoUser",
      items: cart,
      total: total,
      paymentId: response.razorpay_payment_id,
    }),
  });

  localStorage.removeItem("cart");
  setCart([]);

  // 👉 redirect
  window.location.href = "/success";
},

        prefill: {
          name: "Karthick",
          email: "test@gmail.com",
        },

        theme: {
          color: "#16a34a",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          🛒 Your Cart
        </h1>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">
            Your cart is empty 😢
          </p>
        ) : (
          <>
            {/* 🧾 Items */}
            <div className="space-y-4">
             {cart.map((item) => (
  <div
    key={item._id}
    className="flex justify-between items-center border p-4 rounded-xl shadow-sm"
  >
    {/* 📸 LEFT SIDE (IMAGE + DETAILS) */}
    <div className="flex items-center gap-4">
      
      {/* 🍔 IMAGE */}
      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
        <img
          src={item.image}
          alt={item.name}
          className="max-w-full max-h-full object-contain"
        />
      </div>

      {/* 📝 DETAILS */}
      <div>
        <h2 className="font-semibold text-lg">
          {item.name}
        </h2>
        <p className="text-gray-600">
          ₹{item.price} × {item.qty}
        </p>
      </div>
    </div>

    {/* ➕➖ ACTIONS */}
    <div className="flex items-center gap-2">
      <button
        onClick={() => decreaseQty(item._id)}
        className="bg-gray-300 px-3 py-1 rounded"
      >
        -
      </button>

      <span className="font-bold">{item.qty}</span>

      <button
        onClick={() => increaseQty(item._id)}
        className="bg-gray-300 px-3 py-1 rounded"
      >
        +
      </button>

      <button
        onClick={() => removeItem(item._id)}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        ✕
      </button>
    </div>
  </div>
))}
            </div>

            {/* 💰 Total */}
            <div className="mt-6 border-t pt-4">
              <h2 className="text-xl font-bold flex justify-between">
                <span>Total:</span>
                <span className="text-green-600">₹{total}</span>
              </h2>

              <button
                onClick={handlePayment}
                className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold text-lg"
              >
                Pay Now 💳
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}