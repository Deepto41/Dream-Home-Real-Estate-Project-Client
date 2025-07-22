import React, { use, useEffect, useState } from 'react';
import { Authcontext } from '../../../Context/Authcontext';
import axios from 'axios';
import { Link } from 'react-router';

const Boughtproperties = () => {
    const { user, role } = use(Authcontext); 
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      if (!user?.email) return;
      try {
        const res = await axios.get(`https://dream-home-server-eight.vercel.app/offers?email=${user.email}`);
        setOffers(res.data);
      } catch (err) {
        console.error('Failed to fetch offers:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOffers();
  }, [user?.email]);

  if (isLoading) return <p className="p-6">Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {offers.map((offer) => (
        <div key={offer._id} className="bg-white p-4 rounded shadow">
          <img src={offer.property.image} className="w-full h-48 object-cover rounded mb-3" alt="property" />
          <h3 className="text-lg font-bold">{offer.property.title}</h3>
          <p>📍 {offer.property.location}</p>
          <p>👤 Agent: {offer.property.agentName}</p>
          <p>💰 Offered Amount: ৳{offer.offerAmount}</p>
          <p>
            📌 Status: <span className="font-semibold capitalize">{offer.status}</span>
          </p>

      
          {offer.status === 'accepted' && role === 'user' && (
            <Link to={`/dashboard/payment/${offer._id}`}>
              <button className="btn btn-success mt-3">Pay</button>
            </Link>
          )}

       
          {offer.status === 'bought' && offer.transactionId && (
            <div className="mt-3 text-green-600 font-semibold">
              ✅ Payment Completed <br />
              📄 Transaction ID: <span className="text-blue-600">{offer.transactionId}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Boughtproperties;