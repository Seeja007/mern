// src/components/CakeBuilder/CakeCheckout.js
import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";

export default function CakeCheckout() {
  const stripe = useStripe();
  const elements = useElements();
  const location = useLocation();
  const { order } = location.state || {}; // order details passed from CakeBuilder
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handlePayment = async () => {
    if (!stripe || !elements) return;
    setLoading(true);

    try {
      const response = await fetch("http://localhost:6005/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 5000, currency: "usd" }), // $50 default
      });

      const { clientSecret } = await response.json();

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      });

      if (result.error) {
        setMessage("❌ " + result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        setMessage("✅ Payment successful! Cake order placed 🎂");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Payment failed.");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Checkout</h2>
      {order && (
        <div style={{ marginBottom: "20px" }}>
          <h4>Your Cake:</h4>
          <p><b>Base:</b> {order.base}</p>
          <p><b>Layers:</b> {order.layers.join(", ")}</p>
          <p><b>Decorations:</b> {order.decorations.join(", ")}</p>
          <p><b>Message:</b> {order.message}</p>
        </div>
      )}

      <CardElement />
      <button onClick={handlePayment} disabled={!stripe || loading}>
        {loading ? "Processing..." : "Pay Now"}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
