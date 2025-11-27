import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, deleteFromCart } from "../redux/Cartslice";
import { useMemo } from "react";

const Cart = () => {
  const cartitems = useSelector((state) => state.cart.cartitems);
  const dispatch = useDispatch();

  const deleteCart = (item) => {
    dispatch(deleteFromCart(item));
  };

  const incrementCart = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity: quantity + 1 }));
  };

  const decrementCart = (id, quantity) => {
    if (quantity > 1) {
      dispatch(updateQuantity({ id, quantity: quantity - 1 }));
    }
  };

  const totalPrice = useMemo(() => {
    return cartitems.reduce((sum, item) => {
      const price =
        typeof item.price === "string"
          ? parseFloat(item.price.replace(/[^0-9.]/g, ""))
          : item.price;
      return sum + price * item.quantity;
    }, 0);
  }, [cartitems]);

  // ✅ Updated handleCheckout
  const handleCheckout = async () => {
    try {
      const response = await fetch("http://localhost:6005/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItems: cartitems }), // ✅ match backend param
      });

      if (!response.ok) {
        throw new Error("Failed to create checkout session");
      }

      const { url } = await response.json();

      // ✅ Redirect directly to Stripe Checkout page
      window.location.href = url;
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong with checkout. Please try again.");
    }
  };

  return (
    <div className="cart-page">
      <div className="orders-grid">
        {cartitems.map((cake, index) => {
          const displayPrice =
            typeof cake.price === "string"
              ? cake.price.replace(/[^0-9.]/g, "")
              : cake.price;

          return (
            <div className="order-card" key={index}>
              <img src={cake.img} alt={cake.title} />
              <h5>{cake.title}</h5>
              <p>₹{displayPrice} - {cake.desc}</p>

              <div className="quantity-controls">
                <button
                  className="btn btn-secondary"
                  onClick={() => decrementCart(cake.id, cake.quantity)}
                >
                  -
                </button>
                <span>{cake.quantity}</span>
                <button
                  className="btn btn-secondary"
                  onClick={() => incrementCart(cake.id, cake.quantity)}
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-danger"
                onClick={() => deleteCart(cake)}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>

      {cartitems.length > 0 && (
        <div className="cart-total">
          <h3>Total: ₹{totalPrice}</h3>
          <button onClick={handleCheckout}>Proceed to Payment</button>
        </div>
      )}
    </div>
  );
};

export default Cart;
