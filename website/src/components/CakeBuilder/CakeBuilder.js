// frontend/src/components/CakeBuilder/CakeBuilder.js
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import {
  setBase,
  toggleLayer,
  toggleDecoration,
  setMessage,
  setPrice,
  resetCake,
} from "../../redux/cakeBuilderSlice"; 
import { addToCart } from "../../redux/Cartslice"; // ✅ import addToCart
import "./CakeBuilder.css";

export default function CakeBuilder() {
  const dispatch = useDispatch();
  const cakeBuilder = useSelector((state) => state.cakeBuilder);
  const user = useSelector((state) => state.user?.user || null);

  // Calculate price whenever selections change
  useEffect(() => {
    let price = 500; // base price
    price += cakeBuilder.layers.length * 50;
    price += cakeBuilder.decorations.length * 30;
    dispatch(setPrice(price));
  }, [cakeBuilder.base, cakeBuilder.layers, cakeBuilder.decorations, dispatch]);

  // ✅ Add custom cake to cart
  const handleAddToCart = () => {
    if (!cakeBuilder.base) {
      alert("Please select a cake base.");
      return;
    }

    const customCake = {
      id: Date.now(), // unique id
      name: "Custom Cake",
      description: [
        `Base: ${cakeBuilder.base}`,
        `Layers: ${cakeBuilder.layers.join(", ") || "None"}`,
        `Decorations: ${cakeBuilder.decorations.join(", ") || "None"}`,
        `Message: ${cakeBuilder.message || "No message"}`,
      ].join(" | "),
      price: cakeBuilder.price,
      quantity: 1,
    };

    dispatch(addToCart(customCake));
    alert("🎂 Custom cake added to cart!");
  };

  // ✅ Send Mail (to backend)
  const handleSendMail = async () => {
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL || "http://localhost:6005"}/send-mail`,
        {
          to: "seejak91@gmail.com",
          subject: "New Custom Cake Order 🎂",
          text: [
            `Base: ${cakeBuilder.base || "Not selected"}`,
            `Layers: ${cakeBuilder.layers.join(", ") || "None"}`,
            `Decorations: ${cakeBuilder.decorations.join(", ") || "None"}`,
            `Message: ${cakeBuilder.message || "No message"}`,
            `Total Price: ₹${cakeBuilder.price}`,
            `User: ${user?.email || "Guest"}`
          ].join("\n"),
        }
      );

      if (response.data.success) {
        alert("✅ Mail sent successfully to seejak91@gmail.com!");
      } else {
        alert("❌ Failed to send mail.");
      }
    } catch (error) {
      console.error("Mail Error:", error.response?.data || error.message);
      alert("Error sending mail. Check console.");
    }
  };

  const handleReset = () => {
    dispatch(resetCake());
  };

  const layersOptions = ["Cream", "Jam", "Chocolate Ganache"];
  const decorationsOptions = ["Sprinkles", "Fruits", "Chocolate Chips"];

  return (
    <div className="cakebuilder-container">
      <div className="cakebuilder-card">
        <h2 className="cakebuilder-title">🎂 Build Your Own Cake</h2>

        {/* Base Selection */}
        <div>
          <label className="cakebuilder-label">Choose Cake Base</label>
          <select
            value={cakeBuilder.base}
            onChange={(e) => dispatch(setBase(e.target.value))}
            className="cakebuilder-select"
          >
            <option value="">-- Select Base --</option>
            <option value="Vanilla">Vanilla</option>
            <option value="Chocolate">Chocolate</option>
            <option value="Red Velvet">Red Velvet</option>
          </select>
        </div>

        {/* Layers */}
        <div>
          <label className="cakebuilder-label">Layers</label>
          <div className="flex flex-wrap gap-3">
            {layersOptions.map((layer) => (
              <button
                key={layer}
                type="button"
                onClick={() => dispatch(toggleLayer(layer))}
                className={`cakebuilder-option ${
                  cakeBuilder.layers.includes(layer) ? "selected" : "default"
                }`}
              >
                {layer}
              </button>
            ))}
          </div>
        </div>

        {/* Decorations */}
        <div>
          <label className="cakebuilder-label">Decorations</label>
          <div className="flex flex-wrap gap-3">
            {decorationsOptions.map((dec) => (
              <button
                key={dec}
                type="button"
                onClick={() => dispatch(toggleDecoration(dec))}
                className={`cakebuilder-option ${
                  cakeBuilder.decorations.includes(dec) ? "selected" : "default"
                }`}
              >
                {dec}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Message */}
        <div>
          <label className="cakebuilder-label">Custom Message</label>
          <textarea
            rows="3"
            value={cakeBuilder.message}
            onChange={(e) => dispatch(setMessage(e.target.value))}
            placeholder="Happy Birthday Seeja!"
            className="cakebuilder-textarea"
          />
        </div>

        {/* Actions */}
        <div className="cakebuilder-actions">
          <button onClick={handleAddToCart} className="cakebuilder-btn send">
            Add to Cart 🛒
          </button>
          <button onClick={handleSendMail} className="cakebuilder-btn send">
            Send Mail ✉️
          </button>
          <button onClick={handleReset} className="cakebuilder-btn reset">
            Reset
          </button>
        </div>

        {/* Price Preview */}
        <div className="cakebuilder-price">
          Total Price: ₹{cakeBuilder.price}
        </div>
      </div>
    </div>
  );
}
