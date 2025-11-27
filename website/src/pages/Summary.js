import React from "react";

function MyOrders() {
  // Sample static data
  const orders = [
    {
      id: "ORD1023456",
      items: ["Chocolate Cake", "Red Velvet Cupcake"],
      total: 780,
      status: "successfull",
      date: "2025-10-28",
    },
    {
      id: "ORD1048723",
      items: ["Strawberry Cheesecake"],
      total: 540,
      status: "successful",
      date: "2025-10-30",
    },
    {
      id: "ORD1076532",
      items: ["Vanilla Cake", "Blueberry Muffin"],
      total: 620,
      status: "successful",
      date: "2025-11-03",
    },
    {
      id: "ORD1076532",
      items: ["Fruit cake", "Choco Truffle"],
      total: 1000,
      status: "successful",
      date: "2025-11-03",
    },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Poppins, sans-serif" }}>
      <h2 style={{ color: "#d88cf0", marginBottom: "20px" }}>My Orders</h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            backgroundColor: "#f8e8ff",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "8px" }}>Order ID: {order.id}</h3>
          <p>
            <strong>Date:</strong> {order.date}
          </p>
          <p>
            <strong>Items:</strong> {order.items.join(", ")}
          </p>
          <p>
            <strong>Total:</strong> ₹{order.total}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  order.status === "Delivered"
                    ? "green"
                    : order.status === "In Progress"
                    ? "#e6b800"
                    : "#6b6be8",
              }}
            >
              {order.status}
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
