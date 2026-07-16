"use client";

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { getCookie } from "@/helper/cookies";
import { ToastContainer, toast } from "react-toastify";

export default function PaymentPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const bookingId = Number(params.id);
  const amount = Number(searchParams.get("amount"));

  const [paymentMethod, setPaymentMethod] = useState("TRANSFER");

  const [paymentProof, setPaymentProof] = useState("");

  async function handlePayment() {
    try {
      const request = {
        bookingId,
        amount,
        paymentMethod,
        paymentProof,
      };

      const url = `${process.env.NEXT_PUBLIC_API_URL}/payment`;

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await getCookie("token")}`,
        },
        body: JSON.stringify(request),
      });

      const responseData = await response.json();

      if (!response.ok) {
        toast.error(responseData.message || "Payment gagal");

        return;
      }

      toast.success("Payment berhasil dikirim");

      setTimeout(() => {
        router.replace("/customer/booking");
      }, 1500);
    } catch (error) {
      console.log(error);

      toast.error("Terjadi kesalahan");
    }
  }

return (
  <div className="min-h-screen bg-pink-50 p-6">
    <ToastContainer />

    <div className="max-w-3xl mx-auto">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-5xl font-bold text-pink-700">
          Payment
        </h1>

        <p className="text-gray-500 mt-2">
          Complete your payment to continue
        </p>
      </div>

      {/* CARD */}
      <div className="bg-white border border-pink-200 rounded-3xl shadow-md p-8">
        <h2 className="text-3xl font-bold text-pink-700 mb-1">
          Booking #{bookingId}
        </h2>

        <p className="text-gray-500 mb-6">
          Payment Information
        </p>

        {/* TOTAL PAYMENT */}
        <div className="bg-pink-50 border border-pink-100 rounded-2xl p-5 mb-6">
          <p className="text-gray-500">
            Total Payment
          </p>

          <p className="text-4xl font-bold text-pink-700 mt-1">
            Rp {amount.toLocaleString("id-ID")}
          </p>
        </div>

        {/* PAYMENT METHOD */}
        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">
            Payment Method
          </label>

          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
            className="w-full border border-pink-200 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          >
            <option value="TRANSFER">
              TRANSFER
            </option>
          </select>
        </div>

        {/* PAYMENT PROOF */}
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">
            Proof of Payment
          </label>

          <input
            type="text"
            placeholder="Paste URL bukti transfer"
            value={paymentProof}
            onChange={(e) =>
              setPaymentProof(
                e.target.value
              )
            }
            className="w-full border border-pink-200 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={handlePayment}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-2xl font-semibold transition"
        >
          Submit Payment
        </button>
      </div>
    </div>
  </div>
);
}
