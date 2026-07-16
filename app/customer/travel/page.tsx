"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCookie } from "@/helper/cookies";
import {
  toast,
  ToastContainer,
} from "react-toastify";

type TravelType = {
  id: number;
  title: string;
  description: string;
  price: number;
  quota: number;
  duration: string;
};

export default function CustomerTravelPage() {

  const router = useRouter();

  const [travel, setTravel] =
    useState<TravelType[]>([]);

  const [totalPerson, setTotalPerson] =
    useState<{ [key: number]: string }>({});

  const [bookingDate, setBookingDate] =
    useState<{ [key: number]: string }>({});

  useEffect(() => {

    async function getTravel() {

      try {

        const url =
          `${process.env.NEXT_PUBLIC_API_URL}/destination`;

        const response =
          await fetch(url, {
            headers: {
              Authorization:
                `Bearer ${await getCookie("token")}`,
            },
          });

        const responseData =
          await response.json();

        setTravel(responseData);

      } catch (error) {

        console.log(error);

      }

    }

    getTravel();

  }, []);

  async function handleBooking(
    destinationId: number
  ) {

    try {

      const request = {
        destinationId,
        totalPerson: Number(
          totalPerson[destinationId]
        ),
        bookingDate:
          bookingDate[destinationId],
      };

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/booking`;

      const response =
        await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${await getCookie("token")}`,
          },
          body: JSON.stringify(
            request
          ),
        });

      const responseData =
        await response.json();

      if (!response.ok) {

        toast.error(
          responseData.message ||
          "Booking gagal"
        );

        return;
      }

      toast.success(
        "Booking berhasil dibuat"
      );

      setTotalPerson({
        ...totalPerson,
        [destinationId]: "",
      });

      setBookingDate({
        ...bookingDate,
        [destinationId]: "",
      });

      setTimeout(() => {

        router.replace(
          "/customer/booking"
        );

      }, 1500);

    } catch (error) {

      console.log(error);

      toast.error(
        "Terjadi kesalahan"
      );

    }

  }

  return (
  <div className="min-h-screen bg-pink-50 p-6">

    <ToastContainer />

    <div className="mb-8">
      <h1 className="text-5xl font-bold text-pink-700">
        Explore Travel
      </h1>

      <p className="text-gray-500 mt-2">
        Choose your favorite destination
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-6">

      {travel.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-pink-200 rounded-3xl shadow-md hover:shadow-xl transition duration-300 p-6"
        >

          <div className="mb-4">
            <h2 className="text-3xl font-bold text-pink-700">
              {item.title}
            </h2>

            <p className="text-gray-500 mt-2">
              {item.description}
            </p>
          </div>

          <div className="space-y-2 mb-5">

            <p>
              💰 <b>Price:</b> Rp{" "}
              {item.price.toLocaleString("id-ID")}
            </p>

            <p>
              👥 <b>Quota:</b> {item.quota}
            </p>

            <p>
              🕒 <b>Duration:</b> {item.duration}
            </p>

          </div>

          <input
            type="number"
            placeholder="Total Person"
            className="border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-3 rounded-xl w-full"
            value={
              totalPerson[item.id] || ""
            }
            onChange={(e) =>
              setTotalPerson({
                ...totalPerson,
                [item.id]:
                  e.target.value,
              })
            }
          />

          <input
            type="date"
            className="border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-3 rounded-xl w-full mt-3"
            value={
              bookingDate[item.id] || ""
            }
            onChange={(e) =>
              setBookingDate({
                ...bookingDate,
                [item.id]:
                  e.target.value,
              })
            }
          />

          <button
            onClick={() =>
              handleBooking(
                item.id
              )
            }
            className="mt-4 w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-3 rounded-xl"
          >
            Book Now
          </button>

        </div>
      ))}

    </div>

  </div>
);
}