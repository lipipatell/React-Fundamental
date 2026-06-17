import React, { useState } from "react";
import UserContext from "./UserContext.jsx";
import ThemeContext from "./ThemeContext.jsx";
import NotificationContext from "./NotificationContext.jsx";

import Navbar from "./Navbar.jsx";
import Child from "./Child.jsx";
import Notification from "./Notification.jsx";

function App() {
  const [theme, setTheme] = useState("light");
  const [notificationCount] = useState(5);

  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const user = {
    username: "Guest",
    loggedIn: false,
  };

  return (
    <UserContext.Provider value={user}>
      <ThemeContext.Provider value={theme}>
        <NotificationContext.Provider value={notificationCount}>
          <div style={styles.app}>
            <Navbar />
            <button onClick={changeTheme} style={styles.button}>
              Change Theme
            </button>
            <Child />
            <Notification />
          </div>
        </NotificationContext.Provider>
      </ThemeContext.Provider>
    </UserContext.Provider>
  );
}

const styles = {
  app: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "28px",
    fontFamily: "Inter, system-ui, sans-serif",
    color: "#111827",
  },
  button: {
    padding: "12px 20px",
    borderRadius: "8px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginBottom: "20px",
  },
};

export default App;
