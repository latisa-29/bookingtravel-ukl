"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CustomerDashboard() {
  const router = useRouter();

  const [user, setUser] =
    useState<any>(null);

  useEffect(() => {
    const data =
      localStorage.getItem("user");

    if (!data) {
      router.push("/login");
      return;
    }

    const parsed =
      JSON.parse(data);

    if (
      parsed.role !==
      "CUSTOMER"
    ) {
      router.push(
        "/admin/dashboard"
      );
      return;
    }

    setUser(parsed);
  }, []);

return (
  <div className="min-h-screen bg-pink-50 p-8">

    {/* HEADER CARD */}
    <div className="bg-pink-100 rounded-3xl shadow-md p-8 mb-8 flex justify-between items-center">

      <div>
        <h1 className="text-5xl font-bold text-pink-700">
          Customer Dashboard
        </h1>

        <p className="text-gray-600 mt-3 text-xl">
          Welcome back,{" "}
          <span className="font-bold text-pink-600">
            {user?.name}
          </span>
        </p>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          router.push("/login");
        }}
        className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-md"
      >
        Logout
      </button>

    </div>

    {/* MENU */}
    <div className="grid md:grid-cols-2 gap-6">

      {/* EXPLORE TRAVEL */}
      <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition duration-300 p-8">

        <div className="text-6xl mb-4">
          🌍
        </div>

        <h2 className="text-4xl font-bold text-pink-700 mb-3">
          Explore Travel
        </h2>

        <p className="text-gray-600 mb-6 text-lg">
          View available travel destinations.
        </p>

        <button
          onClick={() =>
            router.push("/customer/travel")
          }
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-2xl text-lg"
        >
          Open
        </button>

      </div>

      {/* MY BOOKING */}
      <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition duration-300 p-8">

        <div className="text-6xl mb-4">
          📖
        </div>

        <h2 className="text-4xl font-bold text-pink-700 mb-3">
          My Booking
        </h2>

        <p className="text-gray-600 mb-6 text-lg">
          View your booking history.
        </p>

        <button
          onClick={() =>
            router.push("/customer/booking")
          }
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-2xl text-lg"
        >
          Open
        </button>

      </div>

    </div>

  </div>
);
}