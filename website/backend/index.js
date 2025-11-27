const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");


const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const Stripe = require("stripe");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 6005;

app.use(cors());
app.use(express.json()); // parse JSON body

// ✅ Check required environment variables
if (!process.env.STRIPE_SECRET_KEY) {
  console.error("❌ STRIPE_SECRET_KEY missing in .env");
  process.exit(1);
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI missing in .env");
  process.exit(1);
}

// ✅ MongoDB Connection
const client = new MongoClient(process.env.MONGO_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let usersCollection;
let ordersCollection;

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");
    const db = client.db("bakery");
    usersCollection = db.collection("user");
    ordersCollection = db.collection("orders");
  } catch (error) {
    console.error("❌ MongoDB Error:", error);
    process.exit(1);
  }
}

// ===================== ROUTES =====================

// Test
app.get("/", (req, res) => res.send("✅ Cake Heaven Backend Running"));

// ----------------- AUTH -----------------
app.post("/register", async (req, res) => {
  try {
    const { name, email, Password } = req.body;
    if (!name || !email || !Password)
      return res.status(400).json({ message: "All fields required" });

    const existing = await usersCollection.findOne({ email });
    if (existing) return res.status(409).json({ message: "User exists" });

    const hashed = await bcrypt.hash(Password, 10);
    await usersCollection.insertOne({ name, email, Password: hashed });

    res.status(201).json({ message: "Registered successfully" });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, Password } = req.body;

    // ✅ Find user by email
    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // ✅ Compare hashed passwords using bcrypt
    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // ✅ Return user info safely (no password)
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,       // 👈 Needed for orders
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error("❌ Login Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


app.put("/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await usersCollection.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const hashed = await bcrypt.hash(newPassword, 10);
    await usersCollection.updateOne({ email }, { $set: { Password: hashed } });

    res.json({ message: "Password reset successful" });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------- EMAIL (Cake Design Preview) -----------------
app.post("/api/sendCakeDesign", async (req, res) => {
  const { base, layers, decorations, message, color, description } = req.body;

  if (!base || !Array.isArray(layers) || !Array.isArray(decorations)) {
    return res.status(400).json({ message: "Invalid cake data" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "🎂 New Cake Order Received!",
      html: `
        <h2>🎂 New Cake Design Submitted</h2>
        <p><strong>Base:</strong> ${base}</p>
        <p><strong>Layers:</strong> ${layers.join(", ")}</p>
        <p><strong>Decorations:</strong> ${decorations.join(", ")}</p>
        <p><strong>Message on Cake:</strong> ${message || "None"}</p>
        <p><strong>Cake Color:</strong> ${color || "Not specified"}</p>
        <p><strong>Description:</strong> ${description || "No special instructions."}</p>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.messageId);

    res.status(200).json({ message: "Cake design sent!" });
  } catch (error) {
    console.error("❌ Email Error:", error);
    res.status(500).json({ message: "Email failed", error: error.message });
  }
});

// ----------------- EMAIL (General Send Mail) -----------------
app.post("/send-mail", async (req, res) => {
  const { to, subject, text } = req.body;

  if (!to || !subject || !text) {
    return res.status(400).json({ message: "Missing email fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
    });

    res.json({ success: true, message: "Mail sent successfully" });
  } catch (error) {
    console.error("❌ General Mail Error:", error);
    res.status(500).json({ success: false, message: "Failed to send mail" });
  }
});

// ----------------- STRIPE CHECKOUT -----------------
app.post("/create-checkout-session", async (req, res) => {
  try {
    
    const { cartItems = [], customCake = null, userId,userEmail=null } = req.body;
    console.log(userId);

    if (cartItems.length === 0 && !customCake) {
      return res.status(400).json({ message: "No items to checkout" });
    }

    const lineItems = [];

    if (cartItems.length > 0) {
      cartItems.forEach((item) => {
        if (!item.title || !item.price || !item.quantity) return;
        lineItems.push({
          price_data: {
            currency: "inr",
            product_data: { name: item.title },
            unit_amount: Math.round(item.price * 100),
          },
          quantity: item.quantity,
        });
      });
    }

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

    if (lineItems.length === 0) {
      return res.status(400).json({ message: "No valid items in checkout" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:3000/summary",
      cancel_url: "http://localhost:3000/cancel",
    });

    await ordersCollection.insertOne({
      userId:new ObjectId(userId),
      userEmail: userEmail,
      cartItems,
      customCake,
      totalAmount:
        lineItems.reduce((sum, i) => sum + i.price_data.unit_amount * i.quantity, 0) / 100,
      stripeSessionId: session.id,
      paymentStatus: "Pending",
      createdAt: new Date(),
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("❌ Stripe Checkout Error:", error);
    res.status(500).json({ message: "Payment session failed", error: error.message });
  }
});

// ----------------- ORDER ROUTES -----------------

// ✅ Fetch all orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await ordersCollection.find().sort({ createdAt: -1 }).toArray();
    res.status(200).json(orders);
  } catch (error) {
    console.error("❌ Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});
app.get("/my-orders/:email", async (req, res) => {
  try {
    const userEmail = req.params.email;

    // Find user by email
    const user = await usersCollection.findOne({ email: userEmail });

    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Fetch orders using the user's _id
    const orders = await ordersCollection
      .find({ userId: user._id })
      .sort({ createdAt: -1 })
      .toArray();

    if (orders.length === 0) {
      return res.json({ success: true, message: "No orders found", orders: [] });
    }

    res.json({ success: true, orders });
  } catch (error) {
    console.error("❌ Error fetching orders:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});
// ✅ Fetch orders by user email
app.get("/api/orders/by-email/:email", async (req, res) => {
  try {
    const { email } = req.params;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // ✅ Find the user first
    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Fetch orders for this user's _id
    const userOrders = await ordersCollection
      .find({ userId: user._id.toString() }) // match type used in create-checkout-session
      .sort({ createdAt: -1 })
      .toArray();

    if (!userOrders || userOrders.length === 0) {
      return res.status(404).json({ message: "No orders found yet 😢" });
    }

    res.status(200).json(userOrders);
  } catch (error) {
    console.error("❌ Error fetching orders by email:", error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});


// ✅ Update payment status to "Payment Successful"
app.put("/api/orders/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await ordersCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { paymentStatus: status || "Payment Successful" } }
    );

    res.json({ message: "Payment status updated successfully" });
  } catch (error) {
    console.error("❌ Error updating order:", error);
    res.status(500).json({ message: "Failed to update order status" });
  }
});


app.get("/api/orders/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params; // 🟢 FIX: use req.params, not req.params.id

    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // 🟢 Convert to ObjectId and also match plain string fallback
    const query = {
      $or: [
        { userId: new ObjectId(userId) },
        { userId: userId } // fallback for old string-based entries
      ]
    };

    const userOrders = await ordersCollection
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    if (!userOrders || userOrders.length === 0) {
      return res.status(404).json({ message: "No orders found for this user" });
    }

    res.status(200).json(userOrders);
  } catch (error) {
    console.error("❌ Error fetching user orders:", error);
    res.status(500).json({ message: "Failed to fetch user orders" });
  }
});
app.get("/api/orders/by-email/:email", async (req, res) => {
  try {
    const email = req.params.email;
    const orders = await ordersCollection
      .find({ userEmail: email })
      .sort({ createdAt: -1 })
      .toArray();

    if (orders.length === 0) {
      return res.status(200).json({ message: "No orders found for this email" });
    }

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders by email:", error);
    res.status(500).json({ message: "Server error fetching orders" });
  }
});

// ===================== START SERVER =====================
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
  });
});
