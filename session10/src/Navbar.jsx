import React, { useContext } from "react";
import UserContext from "./UserContext.jsx";

function Navbar() {
  const user = useContext(UserContext);

  return (
    <div style={styles.navbar}>
      <div style={styles.navItem}>Welcome {user.username}</div>
      <div style={styles.navItem}>Status: {user.loggedIn ? "Online" : "Offline"}</div>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "18px 20px",
    backgroundColor: "#f3f4f6",
    borderRadius: "12px",
    marginBottom: "20px",
  },
  navItem: {
    fontSize: "1rem",
    color: "#111827",
  },
};

export default Navbar;
