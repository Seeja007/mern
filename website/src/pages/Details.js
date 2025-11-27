import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token"); // JWT token
        const response = await axios.get("http://localhost:5000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <h2 className="text-3xl font-bold text-center mb-6">My Orders</h2>
      
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white shadow-md rounded-lg p-5">
              <h3 className="font-semibold text-lg mb-2">Order ID: {order._id}</h3>
              <p className="text-sm text-gray-600 mb-2">
                Date: {new Date(order.orderDate).toLocaleDateString()}
              </p>
              
              <div className="border-t border-gray-200 mt-2 pt-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center mb-1">
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <p className="font-semibold mt-3">Total: ₹{order.totalAmount}</p>
              
              <p
                className={`mt-2 font-bold ${
                  order.paymentStatus === "Completed" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {order.paymentStatus === "Completed"
                  ? "✅ Payment Completed"
                  : "⏳ Payment Pending"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
