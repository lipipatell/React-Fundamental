import React, { useEffect, useState } from "react";
import axios from "axios";

function RestaurantSearch() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => setRestaurants(response.data))
      .catch((err) => console.error(err));
  }, []);

  const filtered = restaurants.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Restaurant Search</h3>
      <input
        placeholder="Search restaurants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <ul style={styles.list}>
        {filtered.map((restaurant) => (
          <li key={restaurant.id} style={styles.item}>
            {restaurant.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "16px",
    borderRadius: "8px",
    backgroundColor: "#fff7ed",
    color: "#92400e",
    marginBottom: "16px",
  },
  title: { margin: 0, marginBottom: "10px" },
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #f3f4f6",
    marginBottom: "10px",
    width: "100%",
  },
  list: { paddingLeft: "18px", margin: 0 },
  item: { marginBottom: "6px" },
};

export default RestaurantSearch;
