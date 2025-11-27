import axios from "axios";

function CheckoutButton({ cartItems, customCake }) {
  const handleCheckout = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Please log in before checking out.");
        return;
      }
      const res = await axios.post("http://localhost:6005/create-checkout-session", {
        cartItems,
        customCake,
        userId, 
      });

      if (res.data.url) {
        window.location.href = res.data.url;
      } else {
        alert("Something went wrong with checkout. Please try again.");
      }
    } catch (err) {
      console.error("Checkout Error:", err);
      alert("Failed to start checkout. Please try again later.");
    }
  };

  return (
    <button
      onClick={handleCheckout}
      style={{
        backgroundColor: "#d88cf0",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        padding: "12px 24px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Checkout
    </button>
  );
}

export default CheckoutButton;
