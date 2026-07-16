"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/helper/cookies";

type BookingType = {
  id: number;
  bookingDate: string;
  status: string;
  user: {
    name: string;
  };
  destination: {
    title: string;
  };
  payment: {
    id: number;
    status: string;
  } | null;
};

export default function BookingPage() {
  const [booking, setBooking] =
    useState<BookingType[]>([]);

  useEffect(() => {
    async function getBooking() {
      try {
        const response =
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/booking`,
            {
              headers: {
                Authorization:
                  `Bearer ${await getCookie("token")}`,
              },
            }
          );

        const data =
          await response.json();

        console.log(
          "ALL BOOKING:",
          data
        );

        setBooking(data);
      } catch (error) {
        console.log(error);
      }
    }

    getBooking();
  }, []);

  return (
  <div className="min-h-screen bg-pink-50 p-6">
    <div className="mb-6">
      <h1 className="text-4xl font-bold text-pink-700">
        Data Booking
      </h1>

      <p className="text-gray-500 mt-2">
        Monitor semua booking customer
      </p>
    </div>

    <div className="space-y-5">
      {booking.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-pink-200 rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-pink-700">
                {item.user.name}
              </h2>

              <p className="text-gray-400">
                Booking ID #{item.id}
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm text-gray-500">
                Booking Date
              </p>

              <p className="font-semibold">
                {new Date(
                  item.bookingDate
                ).toLocaleDateString(
                  "id-ID"
                )}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500">
                Destination
              </p>

              <p className="font-semibold text-lg">
                {item.destination.title}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Booking Status
              </p>

              <span
                className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
                  item.status === "PAID"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              >
                {item.status}
              </span>
            </div>

            <div>
              <p className="text-gray-500">
                Payment Status
              </p>

              <span
                className={`inline-block px-3 py-1 rounded-full text-white text-sm font-semibold ${
                  item.payment?.status ===
                  "CONFIRMED"
                    ? "bg-green-500"
                    : item.payment
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {item.payment
                  ? item.payment.status
                  : "BELUM BAYAR"}
              </span>
            </div>

            <div>
              <p className="text-gray-500">
                Payment ID
              </p>

              <p className="font-semibold">
                {item.payment
                  ? `#${item.payment.id}`
                  : "-"}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}