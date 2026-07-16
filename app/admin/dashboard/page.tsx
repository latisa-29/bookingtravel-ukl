"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);

  
  useEffect(() => {
    const data = localStorage.getItem("user");

    if (!data) {
      router.push("/login");
      return;
    }

    const parsed = JSON.parse(data);

    // proteksi role
    if (parsed.role !== "ADMIN") {
      router.push("/customer/dashboard");
      return;
    }

    setUser(parsed);
  }, []);

  return (
  <div className="min-h-screen bg-pink-50 p-8">
    
    {/* HEADER */}
    <div className="bg-pink-100 rounded-2xl shadow-lg p-6 mb-8 flex justify-between items-center">
      <div>
        <h1 className="text-4xl font-bold text-pink-700">
          Admin Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back,
          {" "}
          <span className="font-semibold text-pink-700">
            {user?.name}
          </span>
        </p>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          router.push("/login");
        }}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-medium transition"
      >
        Logout
      </button>
    </div>

    {/* MENU */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* TRAVEL */}
      <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
        <div className="text-5xl mb-4">
          🌍
        </div>

        <h2 className="text-2xl font-bold text-pink-700">
          Manage Travel
        </h2>

        <p className="text-slate-500 mt-2 mb-5">
          Add, edit, and delete destination.
        </p>

        <button
          onClick={() => router.push("/admin/travel")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl"
        >
          Open
        </button>
      </div>

      {/* BOOKING */}
      <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
        <div className="text-5xl mb-4">
          📋
        </div>

        <h2 className="text-2xl font-bold text-pink-700">
          Booking Data
        </h2>

        <p className="text-slate-500 mt-2 mb-5">
          View customer booking information.
        </p>

        <button
          onClick={() => router.push("/admin/booking")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl"
        >
          Open
        </button>
      </div>

      {/* PAYMENT */}
      <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300">
        <div className="text-5xl mb-4">
          💳
        </div>

        <h2 className="text-2xl font-bold text-pink-700">
          Payment Data
        </h2>

        <p className="text-slate-500 mt-2 mb-5">
          View and manage payment records.
        </p>

        <button
          onClick={() => router.push("/admin/payment")}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl"
        >
          Open
        </button>
      </div>

    </div>
  </div>
);
}