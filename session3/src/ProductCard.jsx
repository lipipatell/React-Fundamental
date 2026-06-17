import React from "react";
import PropTypes from "prop-types";

function ProductCard({ productName, price }) {
  return (
    <div style={styles.card}>
      <h2>{productName}</h2>
      <p>Price: ₹{price}</p>
    </div>
  );
}

// Prop Type Validation
ProductCard.propTypes = {
  productName: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired
};

const styles = {
  card: {
    width: "250px",
    padding: "20px",
    margin: "20px",
    border: "1px solid gray",
    borderRadius: "10px",
    textAlign: "center",
    backgroundColor: "#f5f5f5"
  }
};

export default ProductCard;