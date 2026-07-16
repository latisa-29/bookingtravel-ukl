import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-pink-50">

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-24">

        <div className="text-center">

          <h1 className="text-6xl font-bold text-pink-700 mb-6">
            TravelKu
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Temukan destinasi wisata terbaik dan
            pesan perjalanan impianmu dengan mudah,
            cepat, dan aman.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">

            <Link href="/login">
              <button className="bg-pink-600 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-pink-700 shadow-md">
                Login
              </button>
            </Link>

            <Link href="/register">
              <button className="bg-white text-pink-600 border border-pink-300 px-8 py-4 rounded-2xl font-semibold hover:bg-pink-100 shadow-md">
                Register
              </button>
            </Link>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-3xl font-bold text-center text-pink-700 mb-10">
          Why Choose TravelKu?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-pink-700 mb-3">
              Easy Booking
            </h3>

            <p className="text-gray-600">
              Proses pemesanan destinasi wisata
              yang cepat dan mudah digunakan.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-pink-700 mb-3">
              Trusted Service
            </h3>

            <p className="text-gray-600">
              Sistem pembayaran aman dan
              terverifikasi.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-pink-700 mb-3">
              Best Destination
            </h3>

            <p className="text-gray-600">
              Berbagai pilihan destinasi wisata
              menarik tersedia untukmu.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="bg-pink-600 py-20">

        <div className="text-center text-white px-6">

          <h2 className="text-4xl font-bold mb-4">
            Ready For Your Next Adventure?
          </h2>

          <p className="mb-8 text-lg">
            Daftar sekarang dan mulai perjalananmu.
          </p>

          <Link href="/register">
            <button className="bg-white text-pink-600 px-8 py-4 rounded-2xl font-bold hover:bg-pink-100">
              Register Now
            </button>
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500">
        © 2026 TravelKu - Travel Booking System
      </footer>

    </div>
  );
}