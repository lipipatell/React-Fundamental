import React from "react";

function OrderStatus({ isDelivered }) {
  return (
    <div style={isDelivered ? styles.delivered : styles.pending}>
      <h2 style={styles.title}>Order Status</h2>
      <p style={styles.message}>
        {isDelivered ? "Order Delivered 🎉" : "Order on the way 🚚"}
      </p>
    </div>
  );
}

const styles = {
  delivered: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#c8e6c9",
    color: "#1b5e20",
    marginBottom: "16px",
    border: "2px solid #2e7d32",
  },
  pending: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#ffe0b2",
    color: "#e65100",
    marginBottom: "16px",
    border: "2px solid #ff6f00",
  },
  title: { margin: "0 0 8px 0" },
  message: { margin: 0, fontSize: "16px", fontWeight: "600" },
};

export default OrderStatus;
