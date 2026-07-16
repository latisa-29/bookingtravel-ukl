import FormAddTravel from "./form";

export default function AddTravelPage() {
  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-4xl mx-auto">

        <div className="bg-pink-100 rounded-3xl p-8 shadow-md mb-6">
          <h1 className="text-4xl font-bold text-pink-700">
            Add Travel
          </h1>

          <p className="text-gray-600 mt-2">
            Tambahkan destinasi wisata baru ke sistem.
          </p>
        </div>

        <FormAddTravel />

      </div>
    </div>
  );
}