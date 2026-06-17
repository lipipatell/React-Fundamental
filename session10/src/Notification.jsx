import React, { useContext } from "react";
import NotificationContext from "./NotificationContext.jsx";

function Notification() {
  const count = useContext(NotificationContext);

  return (
    <div style={styles.notification}>
      <h2>WhatsApp Messages</h2>
      <p>Unread Messages: {count}</p>
    </div>
  );
}

const styles = {
  notification: {
    padding: "18px",
    borderRadius: "12px",
    backgroundColor: "#dcfce7",
    color: "#065f46",
    marginBottom: "20px",
  },
};

export default Notification;
