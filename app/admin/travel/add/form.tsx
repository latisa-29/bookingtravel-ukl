"use client";

import { useState } from "react";
import { getCookie } from "@/helper/cookies";
import {
  toast,
  ToastContainer,
} from "react-toastify";

export default function FormAddTravel() {

  const [title, setTitle] =
    useState<string>("");

  const [description, setDescription] =
    useState<string>("");

  const [price, setPrice] =
    useState<string>("");

  const [quota, setQuota] =
    useState<string>("");

  const [duration, setDuration] =
    useState<string>("");

  const [type, setType] =
    useState<string>("SINGLE_DESTINATION");

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      const request = {
        title,
        description,
        price: Number(price),
        quota: Number(quota),
        duration,
        type,
      };

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/destination`;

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
          "Gagal menambahkan travel"
        );

        return;
      }

      toast.success(
        "Travel berhasil ditambahkan"
      );

      setTitle("");
      setDescription("");
      setPrice("");
      setQuota("");
      setDuration("");
      setType(
        "SINGLE_DESTINATION"
      );

      setTimeout(() => {

        window.location.href =
          "/admin/travel";

      }, 1000);

    } catch (error) {

      console.log(error);

      toast.error(
        "Terjadi kesalahan"
      );

    }

  }

  return (
  <div>

    <ToastContainer />

    <div className="bg-white rounded-3xl shadow-md border border-pink-100 p-8">

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Destination Title
          </label>

          <input
            type="text"
            placeholder="Masukkan nama destinasi"
            className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700">
            Description
          </label>

          <textarea
            placeholder="Deskripsi destinasi"
            rows={4}
            className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Price
            </label>

            <input
              type="number"
              placeholder="Harga"
              className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              value={price}
              onChange={(e) =>
                setPrice(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Quota
            </label>

            <input
              type="number"
              placeholder="Kuota"
              className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              value={quota}
              onChange={(e) =>
                setQuota(
                  e.target.value
                )
              }
              required
            />
          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Duration
            </label>

            <input
              type="text"
              placeholder="Contoh: 3 Hari 2 Malam"
              className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              value={duration}
              onChange={(e) =>
                setDuration(
                  e.target.value
                )
              }
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Type
            </label>

            <select
              className="w-full border border-pink-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
              value={type}
              onChange={(e) =>
                setType(
                  e.target.value
                )
              }
            >
              <option value="SINGLE_DESTINATION">
                SINGLE_DESTINATION
              </option>
            </select>
          </div>

        </div>

        <button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-4 rounded-xl shadow-md transition"
        >
          Add Travel
        </button>

      </form>

    </div>

  </div>
);
}