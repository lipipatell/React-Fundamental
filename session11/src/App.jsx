import React from "react";
import MovieList from "./MovieList.jsx";
import AddPlaylist from "./AddPlaylist.jsx";
import RestaurantSearch from "./RestaurantSearch.jsx";
import CommentForm from "./CommentForm.jsx";

function App() {
  return (
    <div style={styles.app}>
      <h1 style={styles.header}>Session11 - Axios Demos</h1>
      <MovieList />
      <AddPlaylist />
      <RestaurantSearch />
      <CommentForm />
    </div>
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
  header: { marginTop: 0, marginBottom: "18px" },
};

export default App;
