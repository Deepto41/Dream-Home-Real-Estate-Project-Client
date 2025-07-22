import { loadStripe } from '@stripe/stripe-js';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from './CheckoutForm';

const stripePromise = loadStripe('your_stripe_publishable_key');
const paymentpage = () => {
     const { id } = useParams();
  const [offer, setOffer] = useState(null);

  useEffect(() => {
    fetch(`https://dream-home-server-eight.vercel.app/offers/${id}`)
      .then(res => res.json())
      .then(data => setOffer(data));
  }, [id]);

  if (!offer) return <p>Loading...</p>;

  return (
    <Elements stripe={stripePromise}>
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">Pay for {offer.property?.title}</h2>
        <CheckoutForm offer={offer} />
      </div>
    </Elements>
  );
};

export default paymentpage;