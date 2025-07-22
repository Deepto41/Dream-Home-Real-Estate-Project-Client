import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const AddReviewModal = ({ propertyId, user, onClose }) => {
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    try {
      await axios.post(`https://dream-home-server-eight.vercel.app/reviews`, {
        propertyId,
        userName: user.displayName,
        userEmail: user.email,
        comment,
      });

      Swal.fire({
        icon: "success",
        title: "Review Submitted!",
      });

      onClose();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to submit review.",
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Add Your Review</h2>
        <textarea
          className="textarea textarea-bordered w-full mb-4"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        ></textarea>
        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="btn btn-outline">
            Cancel
          </button>
          <button onClick={handleSubmit} className="btn btn-primary">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddReviewModal;