import FormEditTravel from "./form";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditTravelPage(
  props: Props
) {
  const params = await props.params;

  return (
    <div className="min-h-screen bg-pink-50 p-6">
      <div className="max-w-4xl mx-auto">

        <div className="mb-6">
          <h1 className="text-4xl font-bold text-pink-700">
            Edit Travel
          </h1>

          <p className="text-gray-500 mt-2">
            Update destination information and travel details
          </p>
        </div>

        <div className="bg-white border border-pink-200 rounded-2xl shadow-md p-6">
          <FormEditTravel id={params.id} />
        </div>

      </div>
    </div>
  );
}