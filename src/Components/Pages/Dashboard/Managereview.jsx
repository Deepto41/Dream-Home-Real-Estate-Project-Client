
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const Managereview = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get('https://dream-home-server-eight.vercel.app/reviews');
        setReviews(res.data);
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Delete handler
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to delete this review permanently?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    });

    if (confirm.isConfirmed) {
      try {
        await axios.delete(`https://dream-home-server-eight.vercel.app/reviews/${id}`);
        Swal.fire('Deleted!', 'Review has been deleted.', 'success');

        // Remove deleted review from state
        setReviews(prev => prev.filter(r => r._id !== id));
      } catch (err) {
        console.error(err);
        Swal.fire('Error!', 'Failed to delete review.', 'error');
      }
    }
  };

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-amber-100">
      {reviews.map(review => (
        <div key={review._id} className="bg-white rounded-lg shadow-md p-4">
          <div className="flex items-center gap-3 mb-2">
            <img src={review.reviewerImage} alt="Reviewer" className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-bold">Name:{review.userName}</p>
              <p className="font-bold">Review:{review.comment}</p>
              <p className="text-sm text-gray-500">Email:{review.userEmail}</p>
            </div>
          </div>
          <p className="mb-2">{review.reviewText}</p>
          <button
            onClick={() => handleDelete(review._id)}
            className="btn btn-error text-white btn-sm"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Managereview;