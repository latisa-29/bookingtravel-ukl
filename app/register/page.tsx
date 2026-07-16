"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] =
    useState<string>("");

  const [email, setEmail] =
    useState<string>("");

  const [password, setPassword] =
    useState<string>("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {

      const request = {
        name,
        email,
        password,
      };

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/auth/register`;

      const response =
        await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            request
          ),
        });

      const responseData =
        await response.json();

      console.log(
        "REGISTER RESPONSE:",
        responseData
      );

      if (!response.ok) {

        alert(
          responseData.message ||
          "Register gagal"
        );

        return;
      }

      alert(
        responseData.message ||
        "Register berhasil"
      );

      router.push("/login");

    } catch (error) {

      console.log(error);

      alert(
        "Terjadi kesalahan"
      );

    }
  }

  return (
  <div className="min-h-screen bg-pink-50 flex justify-center items-center px-4">

    <div className="bg-pink-100/60 backdrop-blur-sm rounded-3xl shadow-lg w-full md:w-[500px] p-8">

      <h1 className="text-center text-4xl font-bold text-pink-700 mb-8">
        Register
      </h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Name"
          className="w-full p-4 border-2 border-pink-300 rounded-full mb-4 bg-transparent focus:outline-none focus:border-pink-500"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 border-2 border-pink-300 rounded-full mb-4 bg-transparent focus:outline-none focus:border-pink-500"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 border-2 border-pink-300 rounded-full mb-6 bg-transparent focus:outline-none focus:border-pink-500"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          className="w-full p-4 rounded-full text-white font-bold bg-pink-600 hover:bg-pink-700 transition"
        >
          Register
        </button>

        <div className="text-center mt-5">
          <a
            href="/login"
            className="text-pink-700 underline hover:text-pink-900"
          >
            Already have an account?
          </a>
        </div>

      </form>

    </div>

  </div>
);
}