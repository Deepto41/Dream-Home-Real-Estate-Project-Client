import React, { useEffect, useState } from 'react';

const Latestuserreview = () => {
    const [reviews, setReviews] = useState([]);
    const [loading,setLoading] =useState(true);


  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("https://dream-home-server-eight.vercel.app/reviews/latest");
        const data = await res.json();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);
 if (loading) return <p className="text-center">Loading reviews...</p>;
    
   return (
    <div className="max-w-6xl mx-auto my-12 p-4 mb-4 mt-4">
      <h2 className="text-3xl font-bold mb-6 text-center text-black">Latest User Reviews</h2>

      <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
        {reviews.map((review, i) => (
          <div key={i} className="bg-white shadow-md rounded-lg p-5">
            <div className="flex items-center mb-4">
              <img
                src={review.reviewerImage || "/default-user.png"}
                alt={review.reviewerName}
                className="w-12 h-12 rounded-full object-cover mr-3"
              />
              <div>
                <p className="font-semibold text-black">Name: {review.reviewerName}</p>
                <p className="text-sm text-black">PropertyTitle: {review.propertyTitle}</p>
              </div>
            </div>
            <p className="text-black">Review{review.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
  
};

export default Latestuserreview;