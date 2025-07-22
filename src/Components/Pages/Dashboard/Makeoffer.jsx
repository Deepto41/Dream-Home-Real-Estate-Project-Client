import axios from 'axios';
import React, { use, useState } from 'react';

import { useNavigate, useParams } from 'react-router';
import { Authcontext } from '../../../Context/Authcontext';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';

const Makeoffer = () => {
   const { _id   } = useParams();
  const navigate = useNavigate();
  const { user, role } = use(Authcontext);

  const [offerAmount, setOfferAmount] = useState('');
  const [buyingDate, setBuyingDate] = useState('');
  const [error, setError] = useState('');


  const { data: property, isLoading } = useQuery({
    queryKey: ['property', _id ],
    queryFn: async () => {
      const res = await axios.get(`https://dream-home-server-eight.vercel.app/properties/${_id }`);
      return res.data;
    },
    enabled: !!_id ,
  });

  if (isLoading) return <p>Loading...</p>;

  if (!property) return <p>Property not found</p>;

  if (role !== 'user') {
    return <p className="text-red-500 p-4">Only regular users can make offers. Agents and Admins are not allowed.</p>;
  }

  const [minPrice, maxPrice] = property.priceRange.split('-').map(p => parseFloat(p.trim().replace(/[^\d.]/g, '')));

  const handleSubmit = async e => {
    e.preventDefault();
    const amount = parseFloat(offerAmount);

   if (amount < minPrice || amount > maxPrice) {
  setError(`Offer must be between ৳${minPrice} and ৳${maxPrice}`);
  return;
}

    const offerData = {
  propertyId: _id, 
  buyerEmail: user.email,
  buyerName: user.displayName,
  offerAmount: amount,
  buyingDate,
  status: 'pending',
};

    try {
      await axios.post('https://dream-home-server-eight.vercel.app/offers', offerData);
       Swal.fire({
      icon: 'success',
      title: 'Offer Submitted!',
      text: 'Your offer has been successfully submitted.',
      timer: 2000,
      showConfirmButton: false,
    });
   
        setOfferAmount('');
    setBuyingDate('');
    setError('');
      
    } catch (err) {
      console.error(err);
      Swal.fire({
      icon: 'error',
      title: 'Submission Failed',
      text: 'Failed to submit offer. Please try again later.',
    });
    
      setError('Failed to submit offer');
    }
   
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-gray-400  mt-6 mb-8 rounded shadow">
      <h2 className="text-xl font-bold mb-4 text-black">Make an Offer for: {property.title}</h2>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Property Title:</label>
          <input value={property.title} readOnly className="input input-bordered w-full text-black" />
        </div>
        <div>
          <label>Location:</label>
          <input value={property.location} readOnly className="input input-bordered w-full text-black" />
        </div>
        <div>
          <label>Agent Name:</label>
          <input value={property.agentName} readOnly className="input input-bordered w-full text-black" />
        </div>
        <div>
          <label>Offer Amount :</label>
          <input
            type="number"
            className="input input-bordered w-full text-black"
            value={offerAmount}
            onChange={e => setOfferAmount(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Your Email:</label>
          <input value={user.email} readOnly className="input input-bordered w-full text-black" />
        </div>
        <div>
          <label>Your Name:</label>
          <input value={user.displayName} readOnly className="input input-bordered w-full text-black" />
        </div>
        <div>
          <label>Buying Date:</label>
          <input
            type="date"
            value={buyingDate}
            onChange={e => setBuyingDate(e.target.value)}
            className="input input-bordered w-full text-black"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-full text-black">
          Submit Offer
        </button>
      </form>
    </div>
  );
};

export default Makeoffer;