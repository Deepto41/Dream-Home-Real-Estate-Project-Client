import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
import { Authcontext } from '../../../Context/Authcontext';

const Review = () => {
    const { user } = use(Authcontext);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(`https://dream-home-server-eight.vercel.app/my-reviews?email=${user.email}`) 
        .then(res => {
          const data = res.data;
          if (Array.isArray(data)) {
            setReviews(data);
          } else {
            console.error('Unexpected response format:', data);
            setReviews([]);
          }
        })
        .catch(err => {
          console.error('Error fetching reviews:', err);
          setReviews([]);
        });
    }
  }, [user]);

  const handleDelete = async id => {
    const confirm = window.confirm('Are you sure you want to delete this review?');
    if (!confirm) return;

    try {
      await axios.delete(`https://dream-home-server-eight.vercel.app/reviews/${id}`); 
      setReviews(prev => prev.filter(review => review._id !== id));
    } catch (err) {
      console.error('Error deleting review:', err);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">My Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews found.</p>
      ) : (
        <div className="grid gap-4">
          {reviews.map(review => (
            <div key={review._id} className="p-4 border rounded shadow-md">
              <h3 className="text-xl font-bold text-black">Title: {review.propertyTitle}</h3>
              <p className="text-sm text-gray-600">Agent: {review.userName}</p>
              <p className="text-sm text-gray-600">Description: {review.comment}</p>
              <p className="text-sm text-gray-500">
                Reviewed on: {new Date(review.createdAt).toLocaleString()}
              </p>
              <p className="mt-2">{review.reviewText}</p>
              <button
                onClick={() => handleDelete(review._id)}
                className="mt-2 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Review;