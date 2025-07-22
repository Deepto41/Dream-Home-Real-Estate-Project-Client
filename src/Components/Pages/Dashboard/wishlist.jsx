import React, { use } from "react";
import { useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Authcontext } from "../../../Context/Authcontext";

const wishlist = () => {
  const { user } = use(Authcontext);
  const navigate = useNavigate();

  const {
    data: wishlist = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["wishlist", user?.email],
    queryFn: async () => {
      const res = await axios.get(
        `https://dream-home-server-eight.vercel.app/wishlist/${user.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  const handleRemove = async (id) => {
    try {
      await axios.delete(`https://dream-home-server-eight.vercel.app/wishlist/${id}`);
      refetch();
    } catch (error) {
      console.error("Failed to remove wishlist item:", error);
    }
  };

  if (isLoading) return <p>Loading wishlist...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {wishlist.map((property) => (
        <div
          key={property._id}
          className="border rounded-xl shadow p-4 space-y-3"
        >
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-52 object-cover rounded"
          />
          <h2 className="text-xl font-bold">{property.title}</h2>
          <p className="text-sm text-gray-600">📍 {property.location}</p>
          <p className="text-sm">💰 {property.priceRange}</p>
          <p className="text-sm">
            Status:{" "}
            <span className="font-medium capitalize">{property.status}</span>
          </p>
          <div className="flex items-center gap-3 mt-2">
            {property.agentImage && (
              <img
                src={property.agentImage}
                alt="Agent"
                className="w-10 h-10 rounded-full"
              />
            )}
            <span>{property.agentName}</span>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={() =>
                navigate(`/makeoffer/${property._id}`, {
                  state: { priceRange: property.priceRange },
                })
              }
            >
              Make an Offer
            </button>
            <button
              onClick={() => handleRemove(property.wishlistId)}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default wishlist;
