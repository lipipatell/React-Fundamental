import React from "react";

function CartSummary({ cartItems }) {
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Cart Summary</h2>
      {cartItems.length === 0 ? (
        <p style={styles.empty}>Cart is empty</p>
      ) : (
        <>
          <ul style={styles.list}>
            {cartItems.map((item, index) => (
              <li key={index} style={styles.item}>
                <span style={styles.itemName}>{item.name}</span>
                <span style={styles.itemPrice}>₹{item.price}</span>
              </li>
            ))}
          </ul>
          <div style={styles.total}>
            <strong>Total: ₹{totalPrice}</strong>
          </div>
        </>
      )}
      {cartItems.length >= 3 && (
        <button style={styles.button}>Checkout Now</button>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#fce4ec",
    color: "#880e4f",
    marginBottom: "16px",
  },
  title: { margin: "0 0 12px 0" },
  list: { paddingLeft: "20px", margin: "0 0 12px 0" },
  item: {
    marginBottom: "8px",
    fontSize: "14px",
    display: "flex",
    justifyContent: "space-between",
  },
  itemName: { fontWeight: "600" },
  itemPrice: { color: "#c2185b", fontWeight: "600" },
  total: {
    padding: "10px 0",
    borderTop: "1px solid #c2185b",
    marginBottom: "12px",
    fontSize: "16px",
  },
  empty: { margin: "0 0 12px 0", fontStyle: "italic" },
  button: {
    padding: "10px 16px",
    borderRadius: "6px",
    backgroundColor: "#c2185b",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
  },
};

export default CartSummary;
