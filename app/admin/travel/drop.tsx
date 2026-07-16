"use client";
import { getCookie } from "@/helper/cookies";

import {
  toast,
  ToastContainer,
} from "react-toastify";

type Props = {
  id: number;
};

export default function DropTravel(
  props: Props
) {

  async function handleDeleteTravel() {

    try {

      if (
        !window.confirm(
          "Yakin ingin menghapus travel?"
        )
      ) {
        return;
      }

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/destination/${props.id}`;

      const response =
  await fetch(url, {
    method: "DELETE",
    headers: {
      Authorization:
        `Bearer ${await getCookie("token")}`
    }
  });

      if (!response.ok) {

        toast.error(
          "Gagal menghapus travel"
        );

        return;
      }

      toast.success(
        "Travel berhasil dihapus"
      );

      setTimeout(() => {

        window.location.reload();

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

      <button
        type="button"
        onClick={() =>
          handleDeleteTravel()
        }
        className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
      >
        Delete
      </button>

    </div>
  );
}