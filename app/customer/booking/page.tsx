"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/helper/cookies";
import Link from "next/link";

type BookingType = {
  id: number;
  totalPrice: number;
  totalPerson: number;
  bookingDate: string;
  status: string;

  destination: {
    title: string;
  };

  payment: {
    id: number;
    status: string;
  } | null;
};

export default function MyBookingPage() {
  const [booking, setBooking] =
    useState<BookingType[]>([]);

  useEffect(() => {
    async function getBooking() {
      try {
        const url =
          `${process.env.NEXT_PUBLIC_API_URL}/booking/my`;

        const response =
          await fetch(url, {
            headers: {
              Authorization:
                `Bearer ${await getCookie("token")}`,
            },
          });

        const responseData =
          await response.json();

        console.log(
          "MY BOOKING:",
          responseData
        );

        if (
          Array.isArray(responseData)
        ) {
          setBooking(
            responseData
          );
        } else if (
          responseData?.data &&
          Array.isArray(
            responseData.data
          )
        ) {
          setBooking(
            responseData.data
          );
        } else {
          console.log(
            responseData
          );
          setBooking([]);
        }
      } catch (error) {
        console.log(error);
        setBooking([]);
      }
    }

    getBooking();
  }, []);

return (
  <div className="min-h-screen bg-pink-50 p-6">

    <div className="mb-8">
      <h1 className="text-5xl font-bold text-pink-700">
        My Booking
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your travel bookings
      </p>
    </div>

    <div className="space-y-5">

      {booking.length === 0 ? (

        <div className="bg-white border border-pink-200 rounded-3xl p-8 text-center shadow-md">
          <h2 className="text-2xl font-bold text-pink-600">
            Belum Ada Booking
          </h2>

          <p className="text-gray-500 mt-2">
            Yuk booking destinasi impianmu ✈️
          </p>
        </div>

      ) : (

        booking.map((item) => (

          <div
            key={item.id}
            className="bg-white border border-pink-200 rounded-3xl shadow-md hover:shadow-xl transition duration-300 p-6"
          >

            <div className="flex justify-between items-start mb-4">

              <div>
                <h2 className="text-3xl font-bold text-pink-700">
                  {item.destination?.title}
                </h2>

                <p className="text-gray-400">
                  Booking ID #{item.id}
                </p>
              </div>

              <span
                className={`px-4 py-2 rounded-full text-white font-semibold ${
                  item.payment?.status === "CONFIRMED"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              >
                {item.status}
              </span>

            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-5">

              <div>
                <p className="text-gray-500">
                  Total Person
                </p>

                <p className="font-bold text-lg">
                  👥 {item.totalPerson}
                </p>
              </div>

              <div>
                <p className="text-gray-500">
                  Total Price
                </p>

                <p className="font-bold text-lg">
                  Rp{" "}
                  {item.totalPrice.toLocaleString(
                    "id-ID"
                  )}
                </p>
              </div>

              <div>
                <p className="text-gray-500">
                  Booking Date
                </p>

                <p className="font-bold text-lg">
                  {" "}
                  {new Date(
                    item.bookingDate
                  ).toLocaleDateString(
                    "id-ID"
                  )}
                </p>
              </div>

            </div>

            {!item.payment ? (

              <Link
                href={`/customer/payment/${item.id}?amount=${item.totalPrice}`}
              >
                <button
                  type="button"
                  className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Pay Now
                </button>
              </Link>

            ) : item.payment.status === "PENDING" ? (

              <button
                disabled
                className="bg-yellow-500 text-white px-6 py-3 rounded-xl font-semibold"
              >
                Menunggu Konfirmasi
              </button>

            ) : (

              <button
                disabled
                className="bg-green-500 text-white px-6 py-3 rounded-xl font-semibold"
              >
              Lunas
              </button>

            )}

          </div>

        ))

      )}

    </div>

  </div>
);
}