import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

const Checkout = ({ offer }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (offer?.offerAmount) {
      fetch('https://dream-home-server-eight.vercel.app/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: offer.offerAmount }),
      })
        .then(res => res.json())
        .then(data => setClientSecret(data.clientSecret))
        .catch(err => {
          console.error(err);
          Swal.fire('Error', 'Failed to create payment intent', 'error');
        });
    }
  }, [offer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      setLoading(false);
      return;
    }

    const card = elements.getElement(CardElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card,
    });

    if (error) {
      setLoading(false);
      return Swal.fire('Payment Error', error.message, 'error');
    }

    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (confirmError) {
      setLoading(false);
      return Swal.fire('Error', confirmError.message, 'error');
    }
    try {
      const res = await fetch(`https://dream-home-server-eight.vercel.app/offers/${offer._id}/pay`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ transactionId: paymentIntent.id }),
      });

      const result = await res.json();

      if (result.modifiedCount > 0) {
        Swal.fire('Success', 'Payment Completed!', 'success');
      } else {
        Swal.fire('Warning', 'Payment succeeded but status update failed.', 'warning');
      }
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Payment successful, but failed to update backend.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-4 bg-white shadow rounded">
      <CardElement className="border p-2 rounded" />
      <button type="submit" className="btn btn-primary mt-4 w-full" disabled={!stripe || !clientSecret || loading}>
        {loading ? 'Processing...' : `Pay ৳${offer.offerAmount}`}
      </button>
    </form>
  );
};

export default Checkout;