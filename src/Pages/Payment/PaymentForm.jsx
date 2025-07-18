import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState("");
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const navigate = useNavigate()

  const { isPending, data: sessionInfo = {} } = useQuery({
    queryKey: ["sessions", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/study-sessions/${id}`);
      return res.data;
    },
  });
  if (isPending) {
    return <Loading></Loading>;
  }

  const amount = sessionInfo.registration_fee;
  const amountInCents = amount * 100;
  console.log(amountInCents);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }

    const card = elements.getElement(CardElement);

    if (card == null) {
      return;
    }

    // Use your card Element with other Stripe.js APIs
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      setError(error.message);
    } else {
      setError("");
      console.log("[PaymentMethod]", paymentMethod);
    }

    const res = await axiosSecure.post("/create-payment-intent", {
      amountInCents,
    });

    const clientSecret = res.data.clientSecret;

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
        billing_details: {
          name: user.displayName,
          email: user.email,
        },
      },
    });

    if (result.error) {
      setError(result.error.message);
    } else {
      setError("");
      if (result.paymentIntent.status === "succeeded") {
        console.log("paymet succeeded!");
        console.log(result);

        // booked api call after successful payment

        try {
          const bookingRes = await axiosSecure.post("/booked-session", {
            sessionId: id,
            booked_by: user.email,
            booked_at: new Date().toISOString(),
          });
          //sweetalert2
          if (bookingRes.data.insertedId) {
            Swal.fire({
              title: "You Successfully Booked the session!",
              icon: "success",
            });

            navigate(`/study-sessions/${id}`)
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="mt-30 space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto"
      >
        <CardElement className="p-2 border rounded"></CardElement>
        <button
          className="w-full p-2 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white text-center font-bold"
          type="submit"
          disabled={!stripe}
        >
          Pay
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </div>
  );
};

export default PaymentForm;
