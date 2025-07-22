import React, { use } from "react";
import { useForm } from "react-hook-form";

import axios from "axios";
import { Authcontext } from "../../../Context/Authcontext";
import Swal from "sweetalert2";

const Addproperty = () => {
  const { user } = use(Authcontext);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("location", data.location);
    formData.append("image", data.image[0]);
    formData.append("priceRange", data.priceRange);
    formData.append("agentName", user.displayName);
    formData.append("agentEmail", user.email);

    try {
         await axios.post("https://dream-home-server-eight.vercel.app/properties", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      Swal.fire({
        icon: "success",
        title: "Property Added!",
        text: "Your property has been successfully added.",
        confirmButtonColor: "#3085d6"
      });

      reset();
    } catch (err) {
      console.error("Failed to add property", err);
      Swal.fire({
        icon: "error",
        title: "Failed",
        text: "Something went wrong while adding the property.",
        confirmButtonColor: "#d33"
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-[#00B3F3] rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Add Property</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          type="text"
          placeholder="Property Title"
          {...register("title", { required: true })}
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          placeholder="Location"
          {...register("location", { required: true })}
          className="input input-bordered w-full"
          required
        />
        <input
          type="file"
          {...register("image", { required: true })}
          accept="image/*"
          className="file-input file-input-bordered w-full"
          required
        />
        <input
          type="text"
          placeholder="Price Range"
          {...register("priceRange", { required: true })}
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          value={user?.displayName}
          readOnly
          className="input input-bordered w-full bg-gray-100"
         
        />
        <input
          type="email"
          value={user?.email}
          readOnly
          className="input input-bordered w-full bg-gray-100"
        />
        <button type="submit" className="btn  bg-black text-white w-full">Add Property</button>
      </form>
    </div>
  );
};

export default Addproperty;