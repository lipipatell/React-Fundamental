import React from "react";

function HomePage() {
  return (
    <div style={styles.page}>
      <h1>Home Page</h1>
      <p>Welcome to Flipkart Home</p>
    </div>
  );
}

const styles = {
  page: {
    padding: "24px",
  },
};

export default HomePage;
