"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { storeCookie } from "@/helper/cookies";

export default function LoginPage() {
  const router = useRouter();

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
        email,
        password,
      };

      const url =
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`;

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

      console.log(responseData);

      if (!response.ok) {
        alert(
          responseData.message ||
          "Login gagal"
        );
        return;
      }

      alert("Login berhasil");

      // simpan token
     await storeCookie(
  "token",
  responseData.access_token
);

      // simpan user
      localStorage.setItem(
        "user",
        JSON.stringify(
          responseData.user
        )
      );

      // redirect role
      if (
        responseData.user.role ===
        "ADMIN"
      ) {

        router.push(
          "/admin/dashboard"
        );

      } else {

        router.push(
          "/customer/dashboard"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Terjadi kesalahan"
      );

    }
  }

return (
  <div className="w-full h-dvh flex justify-center items-center bg-pink-50">

    <div className="bg-pink-100/60 backdrop-blur-sm shadow-lg p-8 text-pink-700 rounded-3xl w-full md:w-[500px]">

      <h1 className="text-4xl font-bold text-center mb-8">
        Login
      </h1>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-5 border border-pink-300 rounded-full mb-5 focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-5 border border-pink-300 rounded-full mb-5 focus:outline-none focus:ring-2 focus:ring-pink-500"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          required
        />

        <button
          type="submit"
          className="w-full p-5 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-700 transition"
        >
          Login
        </button>

        <div className="text-center mt-5">
          <a
            href="/register"
            className="text-pink-700 underline hover:text-pink-900"
          >
            Belum punya akun?
          </a>
        </div>

      </form>

    </div>

  </div>
);
}