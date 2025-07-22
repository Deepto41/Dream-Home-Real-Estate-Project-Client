import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React, { use, useState } from "react";
import { useParams } from "react-router";
import { Authcontext } from "../../../Context/Authcontext";
import Swal from "sweetalert2";
import AddReviewModal from "../Dashboard/ReviewModal/Reviewmodal";

const Propertydetails = () => {
  const { _id } = useParams();
  const { user, loading } = use(Authcontext);
  const [showModal, setShowModal] = useState(false);

  const { data: property = {}} = useQuery({
    queryKey: ["property", _id],
    queryFn: async () => {
      const res = await axios.get(`https://dream-home-server-eight.vercel.app/properties/${_id}`);
      return res.data;
    },
  });

  const { data: reviews = [],refetch: refetchReviews } = useQuery({
    queryKey: ["reviews", _id],
    queryFn: async () => {
      const res = await axios.get(`https://dream-home-server-eight.vercel.app/reviews/${_id}`);
      return res.data;
    },
  });

  const handleWishlist = async () => {
    try {
      await axios.post("https://dream-home-server-eight.vercel.app/wishlist", {
        propertyId: _id,
        userEmail: user.email,
        title: property.title,
        priceRange: property.priceRange,
        image: property.image,
      });

      Swal.fire({
        icon: "success",
        title: "Added to Wishlist!",
        text: `${property.title} has been added to your wishlist.`,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK",
      });
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while adding to wishlist!",
      });
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto text-center bg- text-black mt-5 mb-5">
      <img src={property.image} className="rounded-lg mb-4" alt="" />
      <h2 className="text-3xl font-bold text-black">{property.title}</h2>
      <p className="text-black-600 my-2">{property.description}</p>
      <p className="text-black">
        <strong>Location:</strong> {property.location}
      </p>
      <p className="text-black">
        <strong>Price Range:</strong> {property.priceRange}
      </p>
      <p className="text-black">
        <strong>Agent:</strong> {property.agentName}
      </p>

      <button onClick={handleWishlist} className="btn btn-primary mt-4">
        Add to Wishlist
      </button>

      <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-2">Reviews</h3>
        {reviews.map((r, i) => (
          <div key={i} className="border p-4 mb-2 rounded">
            <p>
              <strong>{r.userName}</strong> (
              {new Date(r.createdAt).toLocaleString()})
            </p>
            <p>{r.comment}</p>
          </div>
        ))}
        <button
          onClick={() => setShowModal(true)}
          className="btn btn-outline mt-4"
        >
          Add a Review
        </button>
      </div>

      {showModal && (
        <AddReviewModal
          propertyId={_id}
          user={user}
          onClose={() => {
            setShowModal(false);     
        refetchReviews();
            
       
          }}
        />
      )}
    </div>
  );
};

export default Propertydetails;
