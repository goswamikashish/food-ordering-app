import React from 'react';

const Payment = () => {
  const checkoutHandler = () => {
    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Dashboard se copy karein
      amount: 50000, // Paise mein (50000 paise = 500 INR)
      currency: "INR",
      name: "Foodyfy",
      description: "Test Transaction",
      image: "https://your-logo-url.com/logo.png",
      handler: function (response) {
        // Payment success hone par ye chalega
        alert(`Payment Success! ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: "User Name",
        email: "user@example.com",
        contact: "9999999999"
      },
      notes: {
        address: "Foodyfy Office"
      },
      theme: {
        color: "#ff4757" // Foodyfy ka theme color
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="payment-container">
      <h2>Checkout</h2>
      <p>Total Amount: ₹500</p>
      <button className="pay-button" onClick={checkoutHandler}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;