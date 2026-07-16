"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/helper/cookies";
import {
  toast,
  ToastContainer,
} from "react-toastify";

type Props = {
  id: string;
};

export default function FormEditTravel(
  props: Props
) {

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

  useEffect(() => {

    async function getDetailTravel() {

      try {

        const url =
          `${process.env.NEXT_PUBLIC_API_URL}/destination/${props.id}`;

        const response =
          await fetch(url, {
            method: "GET",
            headers: {
              Authorization:
                `Bearer ${await getCookie("token")}`,
            },
          });

        const responseData =
          await response.json();

        setTitle(
          responseData.title || ""
        );

        setDescription(
          responseData.description || ""
        );

        setPrice(
          String(
            responseData.price || ""
          )
        );

        setQuota(
          String(
            responseData.quota || ""
          )
        );

        setDuration(
          responseData.duration || ""
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Gagal mengambil data"
        );

      }

    }

    getDetailTravel();

  }, [props.id]);

  async function handleUpdateTravel() {

    try {

      const request = {
        title,
        description,
        price: Number(price),
        quota: Number(quota),
        duration,
        type: "SINGLE_DESTINATION",
      };

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/destination/${props.id}`;

      const response =
        await fetch(url, {
          method: "PATCH",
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
          "Gagal update travel"
        );

        return;
      }

      toast.success(
        "Travel berhasil diupdate"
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

    <form className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-pink-700 mb-2">
          Travel Title
        </label>

        <input
          type="text"
          placeholder="Title"
          className="w-full border border-pink-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-pink-700 mb-2">
          Description
        </label>

        <textarea
          placeholder="Description"
          rows={4}
          className="w-full border border-pink-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-pink-700 mb-2">
            Price
          </label>

          <input
            type="number"
            placeholder="Price"
            className="w-full border border-pink-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value
              )
            }
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-pink-700 mb-2">
            Quota
          </label>

          <input
            type="number"
            placeholder="Quota"
            className="w-full border border-pink-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={quota}
            onChange={(e) =>
              setQuota(
                e.target.value
              )
            }
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-pink-700 mb-2">
          Duration
        </label>

        <input
          type="text"
          placeholder="Duration"
          className="w-full border border-pink-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={duration}
          onChange={(e) =>
            setDuration(
              e.target.value
            )
          }
        />
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={() =>
            handleUpdateTravel()
          }
          className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition"
        >
          Update Travel
        </button>
      </div>
    </form>
  </div>
);
}