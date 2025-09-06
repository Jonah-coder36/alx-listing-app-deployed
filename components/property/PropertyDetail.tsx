import Image from "next/image";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  description: string;
  imageUrl: string;
}

export default function PropertyDetail({ property }: { property: Property }) {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <Image
        src={property.imageUrl}
        alt={property.title}
        width={800}
        height={400}
        className="w-full h-80 object-cover rounded-lg"
      />

      <div className="mt-6">
        <h1 className="text-2xl font-bold">{property.title}</h1>
        <p className="text-gray-600">{property.location}</p>
        <p className="text-xl font-semibold mt-4">${property.price} / night</p>

        <div className="mt-4">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="text-gray-700 mt-2">{property.description}</p>
        </div>
      </div>
    </div>
  );
}
