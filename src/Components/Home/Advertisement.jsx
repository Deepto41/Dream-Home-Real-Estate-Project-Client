import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { MdLocationOn } from "react-icons/md";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { BsFillCheckCircleFill, BsXCircleFill } from "react-icons/bs";

const Advertisement = () => {
  const [ads, setAds] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/properties/verified")
      .then((res) => res.json())
      .then((data) => setAds(data))
      .catch((error) => console.error("Error fetching ads:", error));
  }, []);

  return (
    <div className="py-6 px-4 mt-2">
      <h2 className="text-3xl font-bold mb-6 text-center">
        <span className="text-[#00B3F3]">Adverti</span>
        <span className="text-[#F9B233]">sement</span>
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
              <h3 className="text-lg font-bold flex items-center gap-1 text-[#00B3F3]">
                <MdLocationOn />
                {property.location}
              </h3>
              <p className="flex items-center gap-1 text-[#F9B233]">
                <AiOutlineDollarCircle />
                {property.priceRange}
              </p>
              <p
                className="flex items-center gap-1 font-medium"
                style={{
                  color: property.status === "verified" ? "#16a34a" : "#dc2626",
                }}
              >
                {property.status === "verified" ? (
                  <BsFillCheckCircleFill />
                ) : (
                  <BsXCircleFill />
                )}
                {property.status}
              </p>
              <Link
                to={`/property/${property._id}`}
                className="inline-block mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg w-full text-center hover:bg-[#F9B233] transition"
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
