import axios from "axios";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaTrash, FaUser, FaCommentDots, FaEnvelope } from "react-icons/fa";

const Managereview = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:3000/reviews");
        setReviews(res.data);
      } catch (err) {
        console.error("Error fetching reviews:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this review permanently?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/reviews/${id}`);
        Swal.fire("Deleted!", "Review has been deleted.", "success");
        setReviews((prev) => prev.filter((r) => r._id !== id));
      } catch (err) {
        console.error(err);
        Swal.fire("Error!", "Failed to delete review.", "error");
      }
    }
  };

  if (loading) return <p className="text-center text-blue-500">Loading reviews...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-r from-[#00B3F3]/20 to-[#F9B233]/20 min-h-screen">
      {reviews.map((review) => (
        <div
          key={review._id}
          className="bg-white rounded-xl shadow-lg p-4 border-l-4 border-[#00B3F3]"
        >
          <div className="flex items-center gap-4 mb-3">
            <img
              src={review.reviewerImage}
              alt={review.userName}
              className="w-14 h-14 rounded-full border-2 border-[#F9B233]"
            />
            <div className="flex flex-col gap-1">
              <p className="font-bold text-[#00B3F3] flex items-center gap-2">
                <FaUser /> {review.userName}
              </p>
              <p className="text-sm text-[#F9B233] flex items-center gap-2">
                <FaEnvelope /> {review.userEmail}
              </p>
            </div>
          </div>
          <p className="text-gray-700 flex items-center gap-2 mb-2">
            <FaCommentDots /> {review.comment || review.reviewText}
          </p>
          <button
            onClick={() => handleDelete(review._id)}
            className="btn btn-sm bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
          >
            <FaTrash /> Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Managereview;
