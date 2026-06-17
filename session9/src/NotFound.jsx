import React from "react";

function NotFound() {
  return (
    <div style={styles.page}>
      <h1>404 - Page Not Found</h1>
      <p>Sorry, this page does not exist.</p>
    </div>
  );
}

const styles = {
  page: {
    padding: "24px",
  },
};

export default NotFound;
