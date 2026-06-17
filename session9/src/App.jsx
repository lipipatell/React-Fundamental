import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";

import HomePage from "./HomePage.jsx";
import DealsPage from "./DealsPage.jsx";
import CartPage from "./CartPage.jsx";
import NotFound from "./NotFound.jsx";

function App() {
  return (
    <BrowserRouter>
      <nav style={styles.nav}>
        <NavLink
          to="/"
          end
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
            margin: "10px",
            textDecoration: "none",
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/deals"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
            margin: "10px",
            textDecoration: "none",
          })}
        >
          Deals
        </NavLink>
        <NavLink
          to="/cart"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
            margin: "10px",
            textDecoration: "none",
          })}
        >
          Cart
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

const styles = {
  nav: {
    padding: "16px",
    borderBottom: "1px solid #ddd",
    marginBottom: "24px",
  },
};

export default App;
