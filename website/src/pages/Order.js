import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Order.css"; 

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:6005/api/orders");
        setOrders(res.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <p className="loading-text">Loading orders...</p>;
  }

  return (
    <div className="order-container">
      <h2 className="order-heading">Your Orders</h2>
      {orders.length === 0 ? (
        <p className="no-orders">No orders found.</p>
      ) : (
        <div className="order-card-container">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <h3 className="order-id">Order ID: {order._id}</h3>
              <p><strong>Product:</strong> {order.productName}</p>
              <p><strong>Quantity:</strong> {order.quantity}</p>
              <p><strong>Amount:</strong> ₹{order.amount}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    order.paymentStatus === "Payment Successful"
                      ? "status-success"
                      : "status-failed"
                  }
                >
                  {order.paymentStatus}
                </span>
              </p>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Order;
