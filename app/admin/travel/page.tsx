"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CardTravel from "./card-travel";

export type TravelType = {
  id: number;
  title: string;
  description: string;
  price: number;
  quota: number;
  duration: string;
  type: string;
  createdAt: string;
  updatedAt: string;
};

export default function TravelPage() {
  const [travel, setTravel] =
    useState<TravelType[]>([]);

  useEffect(() => {
    async function getTravel() {
      try {
        const url =
          `${process.env.NEXT_PUBLIC_API_URL}/destination`;

        const response =
          await fetch(url);

        const responseData:
          TravelType[] =
          await response.json();

        console.log(
          "TRAVEL DATA:",
          responseData
        );

        setTravel(responseData);

      } catch (error) {

        console.log(error);

      }
    }

    getTravel();
  }, []);

  return (
    <div className="p-5 bg-pink-50 min-h-screen">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl text-pink-700 font-bold">
          Data Travel
        </h1>

        <Link href="/admin/travel/add">
          <button className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-xl shadow-md font-semibold">
            + Add Travel
          </button>
        </Link>

      </div>

      <div className="space-y-3">

        {travel.map((item) => (
          <CardTravel
            key={item.id}
            travel={item}
          />
        ))}

      </div>

    </div>
  );
}