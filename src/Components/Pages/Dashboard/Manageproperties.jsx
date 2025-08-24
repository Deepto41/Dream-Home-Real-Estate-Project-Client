import React from 'react';
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";
import { FaHome } from "react-icons/fa";

const Manageproperties = () => {
  const { data: properties = [], refetch } = useQuery({
    queryKey: ["allProperties"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/properties");
      return res.data;
    },
  });

  const handleVerify = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/properties/${id}/verify`);
      Swal.fire("Verified!", "Property marked as verified", "success");
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to verify property", "error");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(`http://localhost:3000/properties/${id}/reject`);
      Swal.fire("Rejected!", "Property has been rejected", "info");
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to reject property", "error");
    }
  };

  return (
    <div className="p-6">
      {/* Header with Logo */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <FaHome className="text-[#00B3F3] text-4xl" />
        <h2 className="text-3xl font-bold text-[#00B3F3]">Manage Properties</h2>
      </div>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table w-full">
          <thead className="bg-[#00B3F3] text-white">
            <tr>
              <th>Title</th>
              <th>Location</th>
              <th>Price Range</th>
              <th>Agent Name</th>
              <th>Agent Email</th>
              <th>Status</th>
              <th className="text-center"></th>
            </tr>
          </thead>
          <tbody className="bg-gray-50">
            {properties.map((property) => (
              <tr key={property._id} className="hover:bg-gray-100 transition-colors">
                <td className="font-semibold">{property.title}</td>
                <td className="text-gray-600">{property.location}</td>
                <td className="text-[#F9B233] font-semibold">{property.priceRange}</td>
                <td>{property.agentName}</td>
                <td className="text-sm text-gray-500">{property.agentEmail}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-white text-xs font-bold ${
                      property.status === "verified"
                        ? "bg-green-500"
                        : property.status === "rejected"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {property.status || "Pending"}
                  </span>
                </td>
                <td className="flex gap-2 justify-center">
                  {property.status !== "verified" &&
                    property.status !== "rejected" && (
                      <>
                        <button
                          className="px-3 py-1 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm transition"
                          onClick={() => handleVerify(property._id)}
                        >
                          Verify
                        </button>
                        <button
                          className="px-3 py-1 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm transition"
                          onClick={() => handleReject(property._id)}
                        >
                          Reject
                        </button>
                      </>
                    )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Manageproperties;
