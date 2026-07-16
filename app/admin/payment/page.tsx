"use client";

import { useEffect, useState } from "react";
import { getCookie } from "@/helper/cookies";
import { toast, ToastContainer } from "react-toastify";

type PaymentType = {
  id: number;
  amount: number;
  paymentMethod: string;
  paymentProof: string | null;
  status: string;

  booking: {
    user: {
      name: string;
    };

    destination: {
      title: string;
    };
  };
};

export default function PaymentPage() {
  const [payments, setPayments] =
    useState<PaymentType[]>([]);

  async function getPayment() {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/payment`,
        {
          headers: {
            Authorization:
              `Bearer ${await getCookie("token")}`,
          },
        }
      );

      const data = await response.json();

      setPayments(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function confirmPayment(
    paymentId: number
  ) {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/payment/confirm/${paymentId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
            Authorization:
              `Bearer ${await getCookie("token")}`,
          },
          body: JSON.stringify({
            status: "CONFIRMED",
          }),
        }
      );

      if (!response.ok) {
        toast.error(
          "Gagal konfirmasi"
        );
        return;
      }

      toast.success(
        "Payment berhasil dikonfirmasi"
      );

      getPayment();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getPayment();
  }, []);

  return (
  <div className="min-h-screen bg-pink-50 p-6">
    <ToastContainer />

    <div className="mb-6">
      <h1 className="text-4xl font-bold text-pink-700">
        Data Payment
      </h1>

      <p className="text-gray-500 mt-2">
        Monitor dan konfirmasi pembayaran customer
      </p>
    </div>

    <div className="space-y-5">
      {payments.map((item) => (
        <div
          key={item.id}
          className="bg-white border border-pink-200 rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6"
        >
          <div className="flex justify-between items-start mb-5">
            <div>
              <h2 className="text-2xl font-bold text-pink-700">
                {item.booking.user.name}
              </h2>

              <p className="text-gray-400">
                Payment ID #{item.id}
              </p>
            </div>

            <span
              className={`px-4 py-2 rounded-full text-white text-sm font-semibold ${
                item.status === "CONFIRMED"
                  ? "bg-green-500"
                  : "bg-yellow-500"
              }`}
            >
              {item.status}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-500">
                Destination
              </p>

              <p className="font-semibold text-lg">
                {item.booking.destination.title}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Payment Method
              </p>

              <p className="font-semibold">
                {item.paymentMethod}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Amount
              </p>

              <p className="text-2xl font-bold text-pink-600">
                Rp{" "}
                {item.amount.toLocaleString(
                  "id-ID"
                )}
              </p>
            </div>

            <div>
              <p className="text-gray-500">
                Proof
              </p>

              {item.paymentProof ? (
                <a
                  href={item.paymentProof}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-700 underline font-medium"
                >
                  Lihat Bukti Transfer
                </a>
              ) : (
                <span className="text-red-500">
                  Tidak ada bukti transfer
                </span>
              )}
            </div>
          </div>

          <div className="mt-5">
            {item.status ===
            "CONFIRMED" ? (
              <button
                disabled
                className="bg-green-500 text-white px-5 py-2 rounded-xl cursor-not-allowed"
              >
                ✓ Confirmed
              </button>
            ) : (
              <button
                onClick={() =>
                  confirmPayment(item.id)
                }
                className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-xl"
              >
                Confirm Payment
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);
}