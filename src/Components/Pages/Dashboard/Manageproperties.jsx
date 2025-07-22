import React from 'react';
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";

const Manageproperties = () => {
    const { data: properties = [], refetch } = useQuery({
    queryKey: ["allProperties"],
    queryFn: async () => {
      const res = await axios.get("https://dream-home-server-eight.vercel.app/properties");
      return res.data;
    },
  });

  const handleVerify = async (id) => {
    try {
      await axios.patch(`https://dream-home-server-eight.vercel.app/properties/${id}/verify`);
      Swal.fire("Verified!", "Property marked as verified", "success");
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to verify property", "error");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(`https://dream-home-server-eight.vercel.app/properties/${id}/reject`);
      Swal.fire("Rejected!", "Property has been rejected", "info");
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to reject property", "error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Manage Properties</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead className='bg-gray-300'>
            <tr >
              <th>Title</th>
              <th>Location</th>
              <th>Price Range</th>
              <th>Agent Name</th>
              <th>Agent Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody className='bg-green-300'>
            {properties.map((property) => (
              <tr key={property._id}>
                <td>{property.title}</td>
                <td>{property.location}</td>
                <td>{property.priceRange}</td>
                <td>{property.agentName}</td>
                <td>{property.agentEmail}</td>
                <td>
                  <span
                    className={`badge ${
                      property.status === "verified"
                        ? "badge-success"
                        : property.status === "rejected"
                        ? "badge-error"
                        : "badge-warning"
                    }`}
                  >
                    {property.status || "pending"}
                  </span>
                </td>
                <td className="flex gap-2">
                  {property.status !== "verified" &&
                    property.status !== "rejected" && (
                      <>
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleVerify(property._id)}
                        >
                          Verify
                        </button>
                        <button
                          className="btn btn-error btn-sm"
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