import Image from "next/image";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  imageUrl: string;
}

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="border rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <Image
        src={property.imageUrl}
        alt={property.title}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{property.title}</h2>
        <p className="text-sm text-gray-600">{property.location}</p>
        <p className="text-base font-bold mt-2">${property.price} / night</p>
      </div>
    </div>
  );
}
