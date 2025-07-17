import React, { use } from 'react';
import { Authcontext } from '../../../Context/Authcontext';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const Boughtproperties = () => {
  const { user } = use(Authcontext);

  const { data: offers = [], isLoading } = useQuery({
    queryKey: ['offers', user.email],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/offers?email=${user.email}`);
      return res.data;
    }
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      {offers.map(offer => (
        <div key={offer._id} className="bg-white p-4 rounded shadow">
          <img src={offer.property.image} className="w-full h-48 object-cover rounded mb-3" alt="" />
          <h3 className="text-lg font-bold">{offer.property.title}</h3>
          <p>{offer.property.location}</p>
          <p>Agent: {offer.property.agentName}</p>
          <p>Offered: ৳{offer.offerAmount}</p>
          <p>Status: <span className="font-semibold">{offer.status}</span></p>

          {offer.status === 'accepted' && (
            <Link to={`/dashboard/payment/${offer._id}`}>
              <button className="btn btn-success mt-3">Pay</button>
            </Link>
          )}

          {offer.status === 'bought' && offer.transactionId && (
            <p className="mt-3 text-green-600 font-semibold">
              Payment Completed <br />Transaction ID: {offer.transactionId}
            </p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Boughtproperties;