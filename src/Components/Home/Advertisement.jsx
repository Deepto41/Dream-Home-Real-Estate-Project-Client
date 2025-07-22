import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const Advertisement = () => {
  const [ads, setAds] = useState([]);

  useEffect(() => {
    fetch("https://dream-home-server-eight.vercel.app/properties/verified")
      .then((res) => res.json())
      .then((data) => setAds(data))
      .catch((error) => console.error("Error fetching ads:", error));
  }, []);

  return (
    <div className="py-10 px-4 bg-gray-200 mt-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">
        Advertisement
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ads.map((property) => (
          <div
            key={property._id}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-bold  text-black">
                Location: {property.location}
              </h3>
              <p className="text-gray-600">
                Price Range: {property.priceRange}
              </p>
              <p
                className={`${
                  property.status === "verified"
                    ? "text-green-600"
                    : "text-red-500"
                } font-medium`}
              >
                Status: {property.status}
              </p>
              <Link
                to={`/property/${property._id}`}
                className="inline-block mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-green-400 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Advertisement;
