import Link from "next/link";
import DropTravel from "./drop";
import { TravelType } from "./page";

type Props = {
  travel: TravelType;
};

export default function CardTravel(
  props: Props
) {
  return (
    <div className="bg-white border border-pink-300 rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 flex justify-between items-center">

      {/* LEFT */}
      <div>

        <h1 className="text-2xl font-bold text-pink-700">
          {props.travel.title}
        </h1>

        <p className="text-gray-500 mt-1 mb-4">
          {props.travel.description}
        </p>

        <div className="flex flex-wrap gap-2">

          <span className="bg-pink-200 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">
             Harga: Rp{" "}
            {props.travel.price.toLocaleString(
              "id-ID"
            )}
          </span>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
            Kuota: {props.travel.quota}
          </span>

          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
            Durasi: {props.travel.duration}
          </span>

        </div>

      </div>

      {/* RIGHT */}
      <div className="flex gap-3">

        <DropTravel id={props.travel.id} />

        <Link
          href={`/admin/travel/edit/${props.travel.id}`}
        >
          <button
            type="button"
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl transition"
          >
            Edit
          </button>
        </Link>

      </div>

    </div>
  );
}