const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// ✅ Create checkout session
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { cartItems = [], customCake = null } = req.body;

    if ((!cartItems || cartItems.length === 0) && !customCake) {
      return res.status(400).json({ error: "No items found for checkout" });
    }

    const lineItems = [];

    // 🛒 Add cart items
    cartItems.forEach((item) => {
      if (!item.name || !item.price || !item.quantity) return; // skip invalid items
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100), // ensure integer
        },
        quantity: item.quantity,
      });
    });

    // 🎂 Add custom cake if exists
    if (customCake && customCake.price) {
      lineItems.push({
        price_data: {
          currency: "inr",
          product_data: { 
            name: `Custom Cake`,
            description: customCake.description || "Customized Cake Order",
          },
          unit_amount: Math.round(customCake.price * 100),
        },
        quantity: 1,
      });
    }

    // ✅ Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.error("❌ Stripe Session Error:", error.message);
    return res.status(500).json({ error: "Stripe session creation failed", details: error.message });
  }
});

module.exports = router;
