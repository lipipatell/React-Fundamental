import React, { useContext } from "react";
import ThemeContext from "./ThemeContext.jsx";

function Child() {
  const theme = useContext(ThemeContext);
  const isDark = theme === "dark";

  const childStyle = {
    padding: "18px",
    borderRadius: "12px",
    backgroundColor: isDark ? "#0f172a" : "#eef2ff",
    color: isDark ? "#e5e7eb" : "#1e293b",
    marginBottom: "20px",
  };

  return (
    <div style={childStyle}>
      <h2>Child Component</h2>
      <p>Current Theme: {theme}</p>
    </div>
  );
}

export default Child;
