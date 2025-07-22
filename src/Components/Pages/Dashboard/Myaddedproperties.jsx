import React, { use, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Authcontext } from "../../../Context/Authcontext";
import axios from "axios";

import Swal from "sweetalert2";
import { Link } from "react-router";

const Myaddedproperties = () => {
  const { user } = use(Authcontext);

  const [selectedProperty, setSelectedProperty] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: properties = [], refetch } = useQuery({
    queryKey: ["myProperties", user?.email],
    queryFn: async () => {
      const res = await axios.get(
        `https://dream-home-server-eight.vercel.app/properties/agent/${user?.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  const openUpdateModal = (property) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };
  const handleUpdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedProperty = {
      title: form.title.value,
      location: form.location.value,
      priceRange: form.priceRange.value,
    };
        try {
      await axios.put(`https://dream-home-server-eight.vercel.app/properties/${selectedProperty._id}`, updatedProperty);
      Swal.fire("Success!", "Property updated successfully", "success");
      setIsModalOpen(false);
      setSelectedProperty(null);
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to update property", "error");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`https://dream-home-server-eight.vercel.app/properties/${id}`);
        Swal.fire("Deleted!", "Property has been deleted.", "success");
        refetch();
      } catch (error) {
        Swal.fire("Error!", "Failed to delete property.", " error");
      }
    }

  
    const handleUpdate = async (e) => {
   
      e.preventDefault();
      const form = e.target;
      const updatedProperty = {
        title: form.title.value,
        location: form.location.value,
        priceRange: form.priceRange.value,
      };

      try {
        await axios.put(
          `https://dream-home-server-eight.vercel.app/properties/${selectedProperty._id}`,
          updatedProperty
        );
        Swal.fire("Success!", "Property updated successfully", "success");
        setIsModalOpen(false);
        setSelectedProperty(null);
        refetch();
      } catch (error) {
        Swal.fire("Error!", "Failed to update property", "error");
      }
    };
  };

  return (
    <>
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-4">
        {properties.map((property) => (
          <div key={property._id} className="card bg-white shadow-xl">
            <img
              src={property.image}
              className="h-48 w-full object-cover rounded-t"
              alt=""
            />
            <div className="p-4 space-y-2">
              <h2 className="text-xl font-bold">{property.title}</h2>
              <p><strong>Location:</strong> {property.location}</p>
              <p><strong>Price Range:</strong> {property.priceRange}</p>
              <p><strong>Agent:</strong> {property.agentName}</p>
              <p>
                <strong>Status:</strong>
                <span className={`badge ${
                  property.status === "verified"
                    ? "badge-success"
                    : property.status === "rejected"
                    ? "badge-error"
                    : "badge-warning"
                }`}>
                  {property.status}
                </span>
              </p>

              <div className="flex justify-between mt-4">
                {property.status !== "rejected" && (
                  <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => openUpdateModal(property)} 
                  >
                    Update
                  </button>
                )}
                <button
                  className="btn btn-error btn-sm"
                  onClick={() => handleDelete(property._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

   
      {isModalOpen && selectedProperty && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded p-6 w-96 relative">
            <h3 className="text-xl font-bold mb-4 text-center">Update Property</h3>
            <form onSubmit={handleUpdate} className="space-y-3">
              <div>
                <label className="block font-semibold">Title</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={selectedProperty.title}
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold">Location</label>
                <input
                  type="text"
                  name="location"
                  defaultValue={selectedProperty.location}
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block font-semibold">Price Range</label>
                <input
                  type="text"
                  name="priceRange"
                  defaultValue={selectedProperty.priceRange}
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
export default Myaddedproperties;
