import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router';
import { Authcontext } from '../../../Context/Authcontext';

const Makeoffer = () => {
   const { id } = useParams();
  const { user, role } = use(Authcontext); 
  const [property, setProperty] = useState(null);
  const [offerAmount, setOfferAmount] = useState("");
  const [buyingDate, setBuyingDate] = useState("");

  useEffect(() => {
    if (!id) return;
    axios
      .get(`http://localhost:3000/properties/${id}`)
      .then((res) => {
        setProperty(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch property:", err);
      });
  }, [id]);

  const handleOffer = async (e) => {
    e.preventDefault();

    if (role !== "user") {
      toast.error("Only users can make an offer!");
      return;
    }

    if (!property) {
      toast.error("Property data is not loaded.");
      return;
    }

    
    const [min, max] = property.priceRange
      .split("-")
      .map((p) => parseInt(p.trim().replace(/[^\d]/g, "")));
    const amount = parseInt(offerAmount);

    if (isNaN(amount) || amount < min || amount > max) {
      toast.error(`Offer must be between ${min} and ${max}`);
      return;
    }

    const offerData = {
      propertyId: property._id,
      propertyTitle: property.title,
      propertyLocation: property.location,
      priceRange: property.priceRange,
      agentName: property.agentName,
      agentEmail: property.agentEmail,
      agentImage: property.agentImage,
      buyerName: user.displayName,
      buyerEmail: user.email,
      buyerRole: role,
      offerAmount: amount,
      buyingDate,
    };

    try {
      await axios.post("http://localhost:3000/offers", offerData);
      toast.success("Offer submitted successfully!");
      setOfferAmount("");
      setBuyingDate("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  if (!property || !user) return <p>Loading property info...</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border rounded shadow space-y-4">
      <h2 className="text-2xl font-bold mb-4">Make an Offer</h2>
      <form onSubmit={handleOffer} className="space-y-4">
        <input
          readOnly
          value={property.title}
          className="input input-bordered w-full"
        />
        <input
          readOnly
          value={property.location}
          className="input input-bordered w-full"
        />
        <input
          readOnly
          value={property.agentName}
          className="input input-bordered w-full"
        />
        <input
          readOnly
          value={user?.email}
          className="input input-bordered w-full"
        />
        <input
          readOnly
          value={user?.displayName}
          className="input input-bordered w-full"
        />

        <input
          required
          type="number"
          placeholder={`Offer Amount (${property.priceRange})`}
          value={offerAmount}
          onChange={(e) => setOfferAmount(e.target.value)}
          className="input input-bordered w-full"
        />

        <input
          required
          type="date"
          value={buyingDate}
          onChange={(e) => setBuyingDate(e.target.value)}
          className="input input-bordered w-full"
        />

        <button className="btn btn-primary w-full" type="submit">
          Submit Offer
        </button>
      </form>
    </div>
  );
};

export default Makeoffer;